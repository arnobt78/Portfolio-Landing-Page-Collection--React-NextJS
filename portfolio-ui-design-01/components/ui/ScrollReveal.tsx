"use client";

import { motion, stagger, useAnimate, useInView } from "framer-motion";
import { useEffect, useSyncExternalStore } from "react";
import type { ReactNode } from "react";

const motionQuery = "(prefers-reduced-motion: reduce)";
const subscribeToMotion = (onChange: () => void) => {
  const media = window.matchMedia(motionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};
const prefersReducedMotion = () => window.matchMedia(motionQuery).matches;
const serverMotionPreference = () => false;

/** Content remains visible before hydration; marked items replay a brief stagger on re-entry. */
export function ScrollReveal({
  children,
  className,
  delay = 0,
  staggerItems = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  staggerItems?: boolean;
}) {
  const reducedMotion = useSyncExternalStore(subscribeToMotion, prefersReducedMotion, serverMotionPreference);
  const [scope, animate] = useAnimate();
  const inView = useInView(scope, { amount: 0.25 });

  useEffect(() => {
    if (!staggerItems || !inView || reducedMotion || !scope.current) return;
    if (!scope.current.querySelector("[data-reveal-item]")) return;

    const animation = animate(
      "[data-reveal-item]",
      { opacity: [0.8, 1], y: [12, 0] },
      { duration: 0.42, delay: stagger(0.055, { startDelay: delay }), ease: "easeOut" },
    );
    // Finish interrupted entrances so text never remains partially faded or offset.
    return () => animation.complete();
  }, [animate, delay, inView, reducedMotion, scope, staggerItems]);

  return (
    <motion.div
      ref={scope}
      className={className}
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      whileInView={reducedMotion ? undefined : { opacity: [0.85, 1], y: [12, 0] }}
      viewport={{ once: false, amount: 0.25 }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
