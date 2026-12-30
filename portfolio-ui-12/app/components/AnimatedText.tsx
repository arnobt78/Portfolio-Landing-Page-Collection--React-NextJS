"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

type AnimatedTextProps = {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "div";
};

export function AnimatedText({
  children,
  delay = 0,
  duration = 0.6,
  className = "",
  as = "div",
}: AnimatedTextProps) {
  const element = useRef<HTMLElement>(null);
  const Component = as as ElementType;

  useEffect(() => {
    const node = element.current;
    const preference = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!node || preference?.matches || typeof node.animate !== "function") return;
    // The server-rendered heading remains visible even if JavaScript never runs.
    const animation = node.animate(
      [{ translate: "0px 10px" }, { translate: "0px 0px" }],
      { duration: duration * 1000, delay: delay * 1000, fill: "backwards", easing: "cubic-bezier(.22, 1, .36, 1)" },
    );
    const stopForReducedMotion = () => { if (preference?.matches) animation.cancel(); };
    preference?.addEventListener?.("change", stopForReducedMotion);
    return () => {
      preference?.removeEventListener?.("change", stopForReducedMotion);
      animation.cancel();
    };
  }, [delay, duration]);

  return (
    <Component
      ref={element}
      className={className}
    >
      {children}
    </Component>
  );
}
