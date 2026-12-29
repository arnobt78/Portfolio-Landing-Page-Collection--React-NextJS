import { useLayoutEffect } from "react";

// Content is visible by default; motion is an enhancement that can be cancelled.
export function useViewportReveal() {
  useLayoutEffect(() => {
    if (typeof window.IntersectionObserver !== "function" || typeof window.matchMedia !== "function" || !Element.prototype.animate) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (typeof preference.addEventListener !== "function") return;
    const elements = Array.from(document.querySelectorAll(".reveal-on-scroll"));
    const sources = new Map(elements.filter((element) => element.dataset.revealId).map((element) => [element.dataset.revealId, element]));
    const active = new Map();
    const nudges = new Set();
    const visible = new Set();
    const waiting = new Map();
    let observer;

    const release = (element) => {
      const entry = waiting.get(element);
      if (!entry) return;
      waiting.delete(element);
      window.clearTimeout(entry.timer);
      entry.source.removeEventListener("load", entry.check);
      entry.source.removeEventListener("error", entry.check);
      active.delete(element);
      entry.stage.cancel();
      if (visible.has(element)) reveal(element, entry.index, true);
    };

    const releaseReady = (source) => {
      waiting.forEach((entry, element) => {
        if (entry.source === source && visible.has(source) && !active.has(source) && source.complete) release(element);
      });
    };

    const reveal = (element, index, released = false) => {
      if (preference.matches || element.contains(document.activeElement)) return;
      const source = sources.get(element.dataset.revealAfter);
      if (source && !released) {
        // Wait for the image entrance and load, but never block content indefinitely.
        const stage = element.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 2000, fill: "both" });
        const check = () => releaseReady(source);
        const timer = window.setTimeout(() => release(element), 2000);
        waiting.set(element, { stage, source, check, timer, index });
        active.set(element, stage);
        source.addEventListener("load", check);
        source.addEventListener("error", check);
        check();
        return;
      }
      active.get(element)?.cancel();
      const delayValue = getComputedStyle(element).animationDelay.split(",")[0].trim();
      let delay = Math.min(parseFloat(delayValue) * (delayValue.endsWith("ms") ? 1 : 1000) || 0, 320);
      if (source) delay = Number(element.dataset.revealAfterDelay || 0);
      const x = element.dataset.revealDirection === "left" ? -18
        : element.dataset.revealDirection === "right" ? 18
        : element.dataset.revealDirection === "alternate" ? (index % 2 ? 18 : -18) : 0;
      const animation = element.animate(
        [{ opacity: 0, transform: `translate(${x}px, 22px)` }, { opacity: 1, transform: "translate(0, 0)" }],
        { duration: 650, delay, fill: "backwards", easing: "cubic-bezier(0.45, 0, 0.2, 1)" },
      );
      active.set(element, animation);
      animation.onfinish = () => {
        active.delete(element);
        const nudgeTarget = element.querySelector("[data-reveal-nudge]");
        if (nudgeTarget) {
          // Animate a child so the badge's tilt and floating motion remain intact.
          const nudge = nudgeTarget.animate(
            [{ transform: "translateX(0)" }, { transform: "translateX(-4px)" }, { transform: "translateX(3px)" }, { transform: "translateX(-1px)" }, { transform: "translateX(0)" }],
            { duration: 450, easing: "ease-in-out" },
          );
          nudges.add(nudge);
          nudge.onfinish = () => nudges.delete(nudge);
        }
        if (element.dataset.revealId) releaseReady(element);
        // Recheck the settled element, including clipping by ancestor containers.
        observer?.unobserve(element);
        observer?.observe(element);
      };
    };

    const stop = () => {
      observer?.disconnect();
      waiting.forEach((entry) => {
        window.clearTimeout(entry.timer);
        entry.source.removeEventListener("load", entry.check);
        entry.source.removeEventListener("error", entry.check);
      });
      waiting.clear();
      active.forEach((animation) => animation.cancel());
      active.clear();
      nudges.forEach((animation) => animation.cancel());
      nudges.clear();
      visible.clear();
    };

    const start = () => {
      stop();
      if (preference.matches) return;
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!visible.has(entry.target)) {
              visible.add(entry.target);
              reveal(entry.target, elements.indexOf(entry.target));
            }
          } else if (!active.has(entry.target)) {
            visible.delete(entry.target);
          }
        });
      }, { threshold: 0.05 });
      elements.forEach((element, index) => {
        const bounds = element.getBoundingClientRect();
        if (bounds.bottom > 0 && bounds.top < window.innerHeight && bounds.right > 0 && bounds.left < window.innerWidth) {
          visible.add(element);
          reveal(element, index);
        }
        observer.observe(element);
      });
    };

    const showFocused = (event) => {
      active.forEach((animation, element) => {
        if (element.contains(event.target)) {
          animation.cancel();
          active.delete(element);
        }
      });
    };
    document.addEventListener("focusin", showFocused);
    preference.addEventListener("change", start);
    start();
    return () => {
      stop();
      document.removeEventListener("focusin", showFocused);
      preference.removeEventListener("change", start);
    };
  }, []);
}
