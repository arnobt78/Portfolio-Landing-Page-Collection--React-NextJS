"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const selector = "[data-viewport-reveal], .showcase-card, main h1, main h2, main h3, main p";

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
    let initiallyVisible = new WeakSet<Element>();
    let suppressed = new WeakSet<Element>();
    let stopped = false;
    const animations = new Set<Animation>();

    const stop = () => {
      stopped = true;
      observer?.disconnect();
      observer = undefined;
      mutations?.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    };

    const start = () => {
      stop();
      if (preference?.matches) return;
      stopped = false;
      seen = new WeakSet<Element>();
      initiallyVisible = new WeakSet<Element>();
      suppressed = new WeakSet<Element>();
      observer = new IntersectionObserver(
        (entries) => {
          let index = 0;
          for (const entry of entries) {
            const element = entry.target as HTMLElement;
            if (initiallyVisible.has(element)) {
              initiallyVisible.delete(element);
              if (entry.isIntersecting) continue;
            }
            if (suppressed.has(element)) {
              suppressed.delete(element);
              continue;
            }
            if (!entry.isIntersecting) continue;
            if (element.contains(document.activeElement) || typeof element.animate !== "function") continue;
            const direction = index++ % 2 === 0 ? -8 : 8;
            const words = Array.from(element.querySelectorAll<HTMLElement>("[data-wave-word]"));
            const targets = words.length ? words : [element];
            let pending = targets.length;
            // Moving an observed element can cross the threshold; rearm only once the animation settles.
            const revealObserver = observer;
            revealObserver?.unobserve(element);
            targets.forEach((target, wordIndex) => {
              const animation = target.animate(
                [
                  { opacity: 0.88, translate: `${direction}px 14px` },
                  { opacity: 1, translate: "0px 0px" },
                ],
                { duration: 650, delay: Math.min(index - 1, 4) * 70 + Math.min(wordIndex * 35, 420), fill: "backwards", easing: "cubic-bezier(.22, 1, .36, 1)" },
              );
              animations.add(animation);
              animation.onfinish = animation.oncancel = () => {
                animations.delete(animation);
                if (--pending === 0 && !stopped && observer === revealObserver) {
                  suppressed.add(element);
                  revealObserver?.observe(element);
                }
              };
            });
          }
        },
        { rootMargin: "0px 0px -7% 0px", threshold: 0.05 },
      );

      const register = (element: Element) => {
        if (seen.has(element)) return;
        seen.add(element);
        if (!element.matches(".showcase-card") && element.closest(".showcase-card")) return;
        // Text and cards own their reveals; a wrapper must not animate them again.
        if (element.hasAttribute("data-viewport-reveal") && element.querySelector(".showcase-card, h1, h2, h3, p")) return;
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) initiallyVisible.add(element);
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
