import { useEffect } from "react";

// Animate only after an element enters view; without this enhancement content stays visible.
export default function ScrollChoreography() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations = new Set();
    const revealed = new WeakSet();
    const resetTimers = new Map();
    const offsets = {
      up: [0, 24], left: [-24, 12], right: [24, 12], rise: [0, 14],
    };
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const element = entry.target;
        if (!entry.isIntersecting) {
          if (revealed.has(element) && !resetTimers.has(element)) {
            // Ignore brief threshold crossings caused by the reveal itself.
            resetTimers.set(element, setTimeout(() => {
              revealed.delete(element);
              resetTimers.delete(element);
            }, 900));
          }
          continue;
        }
        clearTimeout(resetTimers.get(element));
        resetTimers.delete(element);
        if (revealed.has(element) || preference.matches || element.contains(document.activeElement)) continue;
        revealed.add(element);
        const [offsetX, y] = offsets[element.dataset.reveal] || offsets.up;
        // Keep narrow layouts inside the viewport while preserving vertical motion.
        const x = window.matchMedia("(max-width: 640px)").matches ? 0 : offsetX;
        const animation = element.animate(
          [{ opacity: 0.12, transform: `translate3d(${x}px, ${y}px, 0)` },
            { opacity: 1, transform: "translate3d(0, 0, 0)" }],
          { duration: 650, delay: Number(element.dataset.revealDelay || 0), easing: "cubic-bezier(.22, 1, .36, 1)", fill: "backwards" },
        );
        animations.add(animation);
        animation.onfinish = () => animations.delete(animation);
        animation.oncancel = () => animations.delete(animation);
      }
    }, { threshold: 0.12 });
    document.querySelectorAll("[data-reveal]").forEach((element) => observer.observe(element));
    const onPreferenceChange = () => {
      if (preference.matches) animations.forEach((animation) => animation.cancel());
    };
    let pointerFocus = false;
    const onPointerDown = () => { pointerFocus = true; };
    const onKeyDown = () => { pointerFocus = false; };
    const onFocus = (event) => {
      // Avoid moving a target between pointer-down and pointer-up.
      if (pointerFocus) return;
      event.target.closest("[data-reveal]")?.getAnimations().forEach((animation) => {
        if (animations.has(animation)) animation.cancel();
      });
    };
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown, true);
    document.addEventListener("focusin", onFocus);
    preference.addEventListener("change", onPreferenceChange);
    return () => {
      observer.disconnect();
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown, true);
      document.removeEventListener("focusin", onFocus);
      preference.removeEventListener("change", onPreferenceChange);
      resetTimers.forEach((timer) => clearTimeout(timer));
      animations.forEach((animation) => animation.cancel());
    };
  }, []);
  return null;
}
