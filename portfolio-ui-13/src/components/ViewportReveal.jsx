"use client";
import { useEffect, useRef } from "react";

// Render visible first; replay motion only as an enhancement when entering the viewport.
export default function ViewportReveal({ children, className = "", delay = 0, direction = "up", wave = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    const preference = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!root || !("IntersectionObserver" in window)) return;
    let active = [];
    let visible = false;
    const cancel = () => { active.forEach((animation) => animation.cancel()); active = []; };
    const reveal = () => {
      cancel();
      if (preference?.matches || root.contains(document.activeElement)) return;
      const start = direction === "right" ? "translateX(32px)" : "translateY(22px)";
      if (root.animate) active.push(root.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 650, delay, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" }));
      Array.from(root.children).forEach((child, index) => {
        if (child.animate) active.push(child.animate([{ opacity: 0, transform: start }, { opacity: 1, transform: "none" }], { duration: 650, delay: delay + Math.min(index * 70, 350), easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" }));
      });
      const children = wave ? root.querySelectorAll("[data-wave-letter], [data-skill-item], [data-chart-bar]") : [];
      children.forEach((child, index) => {
        if (!child.animate) return;
        const axis = child.getAttribute("data-chart-bar");
        const from = axis === "vertical" ? "scaleY(.05)" : axis === "horizontal" ? "scaleX(.05)" : "translateY(8px)";
        if (axis) child.style.transformOrigin = axis === "vertical" ? "bottom" : "left";
        active.push(child.animate([{ opacity: 0, transform: from }, { opacity: 1, transform: "none" }], { duration: 400, delay: delay + index * Math.min(35, 1200 / Math.max(children.length - 1, 1)), easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" }));
      });
    };
    const observer = new IntersectionObserver(([entry]) => {
      const inView = entry.isIntersecting && entry.intersectionRatio >= 0.08;
      if (inView && !visible) { visible = true; reveal(); }
      else if (!inView && visible) {
        visible = false;
        cancel();
        if (entry.isIntersecting && !preference?.matches && !root.contains(document.activeElement) && root.animate) {
          active.push(root.animate([{ opacity: 1 }, { opacity: 0.65, offset: 0.7 }, { opacity: 1 }], { duration: 350, easing: "ease-in-out" }));
        }
      } else if (!entry.isIntersecting) cancel();
    }, { threshold: [0, 0.08] });
    const onPreference = () => { if (preference?.matches) cancel(); };
    const onFocus = () => cancel();
    root.addEventListener("focusin", onFocus);
    preference?.addEventListener?.("change", onPreference);
    observer.observe(root);
    return () => { observer.disconnect(); cancel(); root.removeEventListener("focusin", onFocus); preference?.removeEventListener?.("change", onPreference); };
  }, [delay, direction, wave]);
  return <div ref={ref} className={className}>{children}</div>;
}
