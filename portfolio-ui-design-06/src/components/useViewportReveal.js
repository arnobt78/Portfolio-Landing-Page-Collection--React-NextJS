import { useLayoutEffect } from "react";

// Content is visible by default; motion is an enhancement that can be cancelled.
export function useViewportReveal() {
  useLayoutEffect(() => {
    if (typeof window.IntersectionObserver !== "function" || typeof window.matchMedia !== "function" || !Element.prototype.animate) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (typeof preference.addEventListener !== "function") return;
    const elements = Array.from(document.querySelectorAll(".reveal-on-scroll"));
    const active = new Map();
    const visible = new Set();
    let observer;

    const reveal = (element, index) => {
      if (preference.matches || element.contains(document.activeElement)) return;
      active.get(element)?.cancel();
      const delayValue = getComputedStyle(element).animationDelay.split(",")[0].trim();
      const delay = Math.min(parseFloat(delayValue) * (delayValue.endsWith("ms") ? 1 : 1000) || 0, 320);
      const x = element.dataset.revealDirection === "left" ? -18
        : element.dataset.revealDirection === "right" ? 18
        : element.dataset.revealDirection === "alternate" ? (index % 2 ? 18 : -18) : 0;
      const animation = element.animate(
        [{ opacity: 0.15, transform: `translate(${x}px, 22px)` }, { opacity: 1, transform: "translate(0, 0)" }],
        { duration: 650, delay, fill: "backwards", easing: "cubic-bezier(0.45, 0, 0.2, 1)" },
      );
      active.set(element, animation);
      animation.onfinish = () => {
        active.delete(element);
        // Recheck the settled element, including clipping by ancestor containers.
        observer?.unobserve(element);
        observer?.observe(element);
      };
    };

    const stop = () => {
      observer?.disconnect();
      active.forEach((animation) => animation.cancel());
      active.clear();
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
