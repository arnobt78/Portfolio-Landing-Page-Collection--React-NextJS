import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { twMerge } from "tailwind-merge";
import { useMediaQuery } from "react-responsive";
import useReducedMotion from "../hooks/useReducedMotion";

/** Measure the active word so the following text moves with its actual width. */
export const FlipWords = ({ words, duration = 3000, className }) => {
  const reducedMotion = useReducedMotion();
  const isSmallScreen = useMediaQuery({ maxWidth: 640 });
  const [currentWord, setCurrentWord] = useState(words[0]);
  const slotRef = useRef(null);
  const measureRef = useRef(null);
  const displayedWord = reducedMotion ? words[0] : currentWord;

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(() => {
      setCurrentWord((word) => words[(words.indexOf(word) + 1) % words.length]);
    }, duration);
    return () => clearInterval(timer);
  }, [duration, words, reducedMotion]);

  useLayoutEffect(() => {
    const slot = slotRef.current;
    const measure = measureRef.current;
    let mounted = true;
    const updateWidth = () => {
      if (!mounted) return;
      const nextWidth = measure.getBoundingClientRect().width;
      const previousWidth = Number.parseFloat(slot.style.width);
      if (reducedMotion) slot.style.transition = "none";
      if (Number.isFinite(previousWidth) && Math.abs(nextWidth - previousWidth) < 0.05) return;
      // Animate the slot while both words remain anchored beside the following text.
      slot.style.transition = reducedMotion ? "none" : "width 400ms ease-in-out";
      slot.style.width = `${nextWidth}px`;
    };
    updateWidth();
    // Observe the unconstrained sizer so font loading and breakpoint changes remeasure it.
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(updateWidth);
    observer?.observe(measure);
    window.addEventListener("resize", updateWidth);
    document.fonts?.ready.then(updateWidth);
    return () => {
      mounted = false;
      observer?.disconnect();
      window.removeEventListener("resize", updateWidth);
    };
  }, [displayedWord, reducedMotion]);

  return (
    <>
      <span className="sr-only">{words.join(", ")}</span>
      <span
        ref={slotRef}
        aria-hidden="true"
        className={twMerge("relative inline-grid min-w-0 grid-cols-[minmax(0,1fr)] align-baseline", className)}
      >
        <span ref={measureRef} className="invisible col-start-1 row-start-1 w-max whitespace-nowrap">
          {displayedWord}
        </span>
        {reducedMotion ? (
          <span className="col-start-1 row-start-1 whitespace-nowrap">{displayedWord}</span>
        ) : (
          <AnimatePresence initial={false} mode="sync">
            <motion.span
              key={currentWord}
              className="absolute top-0 right-0 origin-right whitespace-nowrap"
              initial={{ opacity: 0, scale: 0.94, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit="exit"
              transition={{ duration: 0.4, ease: "easeInOut" }}
              variants={{
                exit: { opacity: 0, scale: isSmallScreen ? 1.12 : 1.3, y: -6, transition: { duration: 0.4, ease: "easeInOut" } },
              }}
            >
              {currentWord}
            </motion.span>
          </AnimatePresence>
        )}
      </span>
    </>
  );
};
