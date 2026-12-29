import { useEffect } from "react";

// Enhance the already-visible hero and navigation without depending on animation for content.
export default function useIntroAnimation() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const running = new Set();
    const revealed = new WeakSet();
    const resetTimers = new Map();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        const group = entry.target;
        if (!entry.isIntersecting) {
          if (revealed.has(group) && !resetTimers.has(group)) {
            resetTimers.set(group, setTimeout(() => {
              revealed.delete(group);
              resetTimers.delete(group);
            }, 900));
          }
          continue;
        }
        clearTimeout(resetTimers.get(group));
        resetTimers.delete(group);
        if (revealed.has(group) || preference.matches || group.contains(document.activeElement)) continue;
        revealed.add(group);
        [...group.querySelectorAll("[data-intro-item]")]
          .filter((element) => element.getClientRects().length > 0)
          .forEach((element, index) => {
            const animation = element.animate(
              [{ opacity: 0.35, transform: `translate3d(0, ${index % 2 ? 10 : 16}px, 0)` },
                { opacity: 1, transform: "translate3d(0, 0, 0)" }],
              { duration: 600, delay: index * 75, easing: "cubic-bezier(.22, 1, .36, 1)", fill: "backwards" },
            );
            running.add(animation);
            animation.onfinish = () => running.delete(animation);
            animation.oncancel = () => running.delete(animation);
          });
      }
    }, { threshold: 0.1 });
    document.querySelectorAll("[data-intro-group]").forEach((element) => observer.observe(element));
    const onPreferenceChange = () => {
      if (preference.matches) running.forEach((animation) => animation.cancel());
    };
    let pointerFocus = false;
    const onPointerDown = () => { pointerFocus = true; };
    const onKeyDown = () => { pointerFocus = false; };
    const onFocus = (event) => {
      if (pointerFocus) return;
      event.target.closest("[data-intro-item]")?.getAnimations().forEach((animation) => {
        if (running.has(animation)) animation.cancel();
      });
    };
    preference.addEventListener("change", onPreferenceChange);
    document.addEventListener("pointerdown", onPointerDown, true);
    document.addEventListener("keydown", onKeyDown, true);
    document.addEventListener("focusin", onFocus);
    return () => {
      observer.disconnect();
      resetTimers.forEach((timer) => clearTimeout(timer));
      running.forEach((animation) => animation.cancel());
      preference.removeEventListener("change", onPreferenceChange);
      document.removeEventListener("pointerdown", onPointerDown, true);
      document.removeEventListener("keydown", onKeyDown, true);
      document.removeEventListener("focusin", onFocus);
    };
  }, []);
}
