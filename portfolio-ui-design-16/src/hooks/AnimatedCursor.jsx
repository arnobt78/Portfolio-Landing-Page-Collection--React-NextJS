import { useEffect, useRef, useState } from "react";

const DEFAULT_CLICKABLES = 'a, button, input, textarea, select, label, [role="button"], .link';

/** Decorative cursor for a fine pointer. Native cursors remain available for touch and reduced motion. */
export default function AnimatedCursor({
  outerStyle,
  innerStyle,
  color = "220, 90, 90",
  outerAlpha = 0.3,
  innerSize = 8,
  innerScale = 0.6,
  outerSize = 8,
  outerScale = 6,
  trailingSpeed = 8,
  clickables,
}) {
  const inner = useRef(null);
  const outer = useRef(null);
  const [enabled, setEnabled] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const selector = clickables?.join(",") || DEFAULT_CLICKABLES;

  useEffect(() => {
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(pointer.matches && !motion.matches);
    pointer.addEventListener("change", update);
    motion.addEventListener("change", update);
    return () => {
      pointer.removeEventListener("change", update);
      motion.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const innerNode = inner.current;
    const outerNode = outer.current;
    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let initialized = false;

    const animate = () => {
      currentX += (targetX - currentX) / Math.max(1, trailingSpeed);
      currentY += (targetY - currentY) / Math.max(1, trailingSpeed);
      outerNode.style.left = `${currentX}px`;
      outerNode.style.top = `${currentY}px`;
      if (Math.abs(targetX - currentX) > 0.1 || Math.abs(targetY - currentY) > 0.1) {
        frame = requestAnimationFrame(animate);
      } else {
        frame = 0;
      }
    };
    const move = (event) => {
      if (event.pointerType && event.pointerType !== "mouse") return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!initialized) {
        currentX = targetX;
        currentY = targetY;
        initialized = true;
      }
      innerNode.style.left = `${targetX}px`;
      innerNode.style.top = `${targetY}px`;
      innerNode.style.opacity = "1";
      outerNode.style.opacity = "1";
      document.body.classList.add("custom-cursor-active");
      if (!frame) frame = requestAnimationFrame(animate);
    };
    const setInteractive = (event) => {
      const isInteractive = event.target instanceof Element && Boolean(event.target.closest(selector));
      innerNode.style.transform = `translate(-50%, -50%) scale(${isInteractive ? innerScale : 1})`;
      outerNode.style.transform = `translate(-50%, -50%) scale(${isInteractive ? outerScale : 1})`;
    };
    const hide = () => {
      innerNode.style.opacity = "0";
      outerNode.style.opacity = "0";
      document.body.classList.remove("custom-cursor-active");
    };
    const leave = (event) => { if (!event.relatedTarget) hide(); };
    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", setInteractive);
    document.addEventListener("pointerout", leave);
    window.addEventListener("blur", hide);
    return () => {
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", setInteractive);
      document.removeEventListener("pointerout", leave);
      window.removeEventListener("blur", hide);
      if (frame) cancelAnimationFrame(frame);
      document.body.classList.remove("custom-cursor-active");
    };
  }, [enabled, innerScale, outerScale, selector, trailingSpeed]);

  if (!enabled) return null;
  const common = {
    position: "fixed",
    borderRadius: "50%",
    pointerEvents: "none",
    opacity: 0,
    transform: "translate(-50%, -50%)",
    transition: "opacity 0.15s ease-in-out, transform 0.2s ease-in-out",
  };
  return (
    <>
      <div ref={outer} aria-hidden="true" style={{ ...common, width: outerSize, height: outerSize, backgroundColor: `rgba(${color}, ${outerAlpha})`, ...outerStyle }} />
      <div ref={inner} aria-hidden="true" style={{ ...common, width: innerSize, height: innerSize, backgroundColor: `rgba(${color}, 1)`, ...innerStyle }} />
    </>
  );
}
