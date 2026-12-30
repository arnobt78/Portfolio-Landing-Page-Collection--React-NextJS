"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const selector = "[data-viewport-reveal], .showcase-card";

/** Enhance server-visible content after it enters the viewport; never hide the page shell. */
export function ViewportMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.querySelector("main");
    if (!root || !("IntersectionObserver" in window)) return;

    const preference = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    let mutations: MutationObserver | undefined;
    let seen = new WeakSet<Element>();
    const animations = new Set<Animation>();

    const stop = () => {
      observer?.disconnect();
      mutations?.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    };

    const start = () => {
      stop();
      if (preference?.matches) return;
      seen = new WeakSet<Element>();
      observer = new IntersectionObserver(
        (entries) => {
          let index = 0;
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            observer?.unobserve(entry.target);
            const element = entry.target as HTMLElement;
            if (element.contains(document.activeElement) || typeof element.animate !== "function") continue;
            const direction = index++ % 2 === 0 ? -8 : 8;
            const animation = element.animate(
              [
                { opacity: 0.88, translate: `${direction}px 14px` },
                { opacity: 1, translate: "0px 0px" },
              ],
              { duration: 650, delay: Math.min(index - 1, 4) * 70, fill: "backwards", easing: "cubic-bezier(.22, 1, .36, 1)" },
            );
            animations.add(animation);
            animation.onfinish = animation.oncancel = () => animations.delete(animation);
          }
        },
        { rootMargin: "0px 0px -7% 0px", threshold: 0.05 },
      );

      const register = (element: Element) => {
        if (seen.has(element)) return;
        seen.add(element);
        // Cards animate independently; do not compound their parent section's movement.
        if (element.hasAttribute("data-viewport-reveal") && element.querySelector(".showcase-card")) return;
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) return;
        observer?.observe(element);
      };
      const scan = (node: Element) => {
        if (node.matches(selector)) register(node);
        node.querySelectorAll(selector).forEach(register);
      };
      scan(root);
      if ("MutationObserver" in window) {
        mutations = new MutationObserver((records) => {
          for (const record of records) {
            record.addedNodes.forEach((node) => {
              if (node instanceof Element) scan(node);
            });
          }
        });
        mutations.observe(root, { childList: true, subtree: true });
      }
    };

    start();
    preference?.addEventListener?.("change", start);
    return () => {
      preference?.removeEventListener?.("change", start);
      stop();
    };
  }, [pathname]);

  return null;
}
