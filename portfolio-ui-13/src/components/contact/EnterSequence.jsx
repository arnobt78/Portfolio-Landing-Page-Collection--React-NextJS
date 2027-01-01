"use client";
import { useEffect, useRef } from "react";

// Enhance the already-rendered form without hiding it if animation is unavailable.
export default function EnterSequence({ children }) {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    const preference = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!root || !("IntersectionObserver" in window) || preference?.matches) return;
    const animations = [];
    const animatedElements = new Map();
    const onFocus = (event) => animatedElements.get(event.target)?.cancel();
    root.addEventListener("focusin", onFocus);
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      root.querySelectorAll("h1, p, input, textarea, button").forEach((node, index) => {
        if (node === document.activeElement || !node.animate) return;
        const animation = node.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 600, delay: Math.min(index * 100, 600), easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" });
        animations.push(animation);
        animatedElements.set(node, animation);
      });
    }, { threshold: 0.05 });
    const onPreferenceChange = () => {
      if (!preference?.matches) return;
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
    preference?.addEventListener?.("change", onPreferenceChange);
    observer.observe(root);
    return () => { observer.disconnect(); animations.forEach((animation) => animation.cancel()); preference?.removeEventListener?.("change", onPreferenceChange); root.removeEventListener("focusin", onFocus); };
  }, []);
  return <div ref={ref} className="w-full">{children}</div>;
}
