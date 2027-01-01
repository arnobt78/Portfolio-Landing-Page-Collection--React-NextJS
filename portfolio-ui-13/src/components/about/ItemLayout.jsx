"use client";
import { useEffect, useRef } from "react";
import clsx from "clsx";

// Content stays readable without JavaScript; motion enhances it once in view.
const ItemLayout = ({ children, className, delay = 0 }) => {
  const ref = useRef(null);
  useEffect(() => {
    const node = ref.current;
    const preference = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!node || !("IntersectionObserver" in window) || !node.animate || preference?.matches) return;
    let animation;
    const childAnimations = [];
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.unobserve(node);
      node.querySelectorAll("[data-wave-word], [data-skill-item], [data-chart-bar]").forEach((child, index) => {
        const axis = child.getAttribute("data-chart-bar");
        const from = axis === "vertical" ? "scaleY(0.05)" : axis === "horizontal" ? "scaleX(0.05)" : "translateY(10px)";
        if (axis) child.style.transformOrigin = axis === "vertical" ? "bottom" : "left";
        childAnimations.push(child.animate([{ opacity: 0, transform: from }, { opacity: 1, transform: "none" }], { duration: 480, delay: delay + Math.min(index * 28, 450), easing: "ease-out", fill: "backwards" }));
      });
      animation = node.animate([{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 700, delay, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" });
    }, { threshold: 0.08 });
    const onPreferenceChange = () => {
      if (!preference?.matches) return;
      observer.disconnect();
      animation?.cancel();
      childAnimations.forEach((item) => item.cancel());
    };
    preference?.addEventListener?.("change", onPreferenceChange);
    observer.observe(node);
    return () => { observer.disconnect(); animation?.cancel(); childAnimations.forEach((item) => item.cancel()); preference?.removeEventListener?.("change", onPreferenceChange); };
  }, [delay]);
  return <div ref={ref} className={clsx("custom-bg p-6 sm:p-8 rounded-xl flex items-center justify-center space-y-8", className)}>{children}</div>;
};
export default ItemLayout;
