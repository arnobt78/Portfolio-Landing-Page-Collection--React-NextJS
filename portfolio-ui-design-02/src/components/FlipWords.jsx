import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { twMerge } from "tailwind-merge";
import useReducedMotion from "../hooks/useReducedMotion";

/** Cycle words in a measured slot so the following text never shifts. */
export const FlipWords = ({ words, duration = 3000, className }) => {
  const reducedMotion = useReducedMotion();
  const [currentWord, setCurrentWord] = useState(words[0]);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(() => {
      setCurrentWord((word) => words[(words.indexOf(word) + 1) % words.length]);
    }, duration);
    return () => clearInterval(timer);
  }, [duration, words, reducedMotion]);

  return (
    <>
      <span className="sr-only">{words.join(", ")}</span>
      <span aria-hidden="true" className={twMerge("relative inline-grid align-baseline", className)}>
        {/* Invisible grid items reserve the width of the longest word at every breakpoint. */}
        {words.map((word, index) => (
          <span key={`${word}-${index}`} className="invisible col-start-1 row-start-1 whitespace-nowrap">
            {word}
          </span>
        ))}
        {reducedMotion ? (
          <span className="col-start-1 row-start-1 whitespace-nowrap">{words[0]}</span>
        ) : (
          <AnimatePresence initial={false} mode="sync">
            <motion.span
              key={currentWord}
              className="col-start-1 row-start-1 whitespace-nowrap"
              initial={{ opacity: 0, scale: 0.96, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.04, y: -6 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              {currentWord}
            </motion.span>
          </AnimatePresence>
        )}
      </span>
    </>
  );
};
