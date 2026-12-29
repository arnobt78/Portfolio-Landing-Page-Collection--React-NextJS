"use client";

import { Fragment, useEffect, useRef, useSyncExternalStore } from "react";
import type { ReactNode } from "react";

const motionQuery = "(prefers-reduced-motion: reduce)";
const subscribeToMotion = (onChange: () => void) => {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};
const prefersReducedMotion = () => window.matchMedia(motionQuery).matches;
const serverMotionPreference = () => false;

/** Preserve real spaces and one accessible text stream while allowing words to animate. */
export function WaveText({ text }: { text: string }) {
  return text.split(/(\s+)/).map((part, index) =>
    /^\s+$/.test(part) ? part : (
      <Fragment key={index}><span data-wave-word className="inline-block">{part}</span></Fragment>
    ),
  );
}

/** Arm only non-interactive content and replay after its scope has fully left the viewport. */
export function ScrollReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  staggerItems?: boolean;
}) {
  const reducedMotion = useSyncExternalStore(subscribeToMotion, prefersReducedMotion, serverMotionPreference);
  const scope = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = scope.current;
    if (!root) return;
    const clearPending = () => root.removeAttribute("data-wave-pending");
    const animations: Animation[] = [];
    const finish = () => {
      animations.splice(0).forEach((animation) => animation.cancel());
      clearPending();
    };
    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal-item]"))
      .filter((item) => item.closest("[data-wave-scope]") === root && !item.closest('[aria-hidden="true"]') && !item.matches("a, button, input, select, textarea") && !item.querySelector("a, button, input, select, textarea, [tabindex]"));

    if (reducedMotion || !targets.length || !("IntersectionObserver" in window) || !("animate" in Element.prototype)) {
      root.setAttribute("data-wave-managed", "");
      finish();
      return;
    }

    let watchdog: number | undefined;
    try {
      const bounds = root.getBoundingClientRect();
      // If the watchdog already exposed an on-screen scope, don't hide it again on late hydration.
      let skipFirstEntrance = !document.documentElement.hasAttribute("data-wave-boot") && bounds.bottom > 0 && bounds.top < window.innerHeight;
      if (!skipFirstEntrance) root.setAttribute("data-wave-pending", "");
      // An observer that never delivers its initial callback must not strand text invisibly.
      watchdog = window.setTimeout(() => { clearPending(); skipFirstEntrance = true; }, 2500);
      const observer = new IntersectionObserver(([entry]) => {
        window.clearTimeout(watchdog);
        if (!entry.isIntersecting) {
          finish();
          root.setAttribute("data-wave-pending", "");
          skipFirstEntrance = false;
          return;
        }
        if (skipFirstEntrance) {
          skipFirstEntrance = false;
          return;
        }
        finish();
        try {
          targets.forEach((item, groupIndex) => {
            // The moving testimonial strip owns its own transform; skip horizontally off-screen quotes.
            if (item.closest('[aria-label="Client testimonials"]')) {
              const rect = item.getBoundingClientRect();
              if (rect.right <= 0 || rect.left >= window.innerWidth) return;
            }
            const words = Array.from(item.querySelectorAll<HTMLElement>("[data-wave-word]"));
            const parts = words.length ? words : [item];
            parts.forEach((part, index) => {
              animations.push(part.animate(
                [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "translateY(0)" }],
                { duration: 480, delay: Math.min(delay * 1000 + groupIndex * 60, 200) + index * Math.min(28, 420 / Math.max(1, parts.length - 1)), easing: "cubic-bezier(0.42, 0, 0.58, 1)", fill: "both" },
              ));
            });
          });
        } catch { finish(); }
      }, { threshold: 0 });
      observer.observe(root);
      root.setAttribute("data-wave-managed", "");
      return () => { window.clearTimeout(watchdog); observer.disconnect(); finish(); };
    } catch {
      window.clearTimeout(watchdog);
      root.setAttribute("data-wave-managed", "");
      finish();
    }
  }, [delay, reducedMotion]);

  return <div ref={scope} data-wave-scope className={className}>{children}</div>;
}
