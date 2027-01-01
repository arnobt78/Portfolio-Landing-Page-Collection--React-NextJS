"use client";
import React, { useEffect, useState } from "react";

// Returns a single firefly with random position and animation duration (5–10s)
const createFirefly = () => ({
  id: Math.random(),
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  animationDuration: `${Math.random() * 5 + 5}s`,
});

// Ambient effect: adds glowing dots that move using the "move" keyframe from globals.css
const FireFliesBackground = () => {
  const [fireflies, setFireflies] = useState([]);

  // Add one firefly per second; keep only the last 14 to limit DOM nodes
  useEffect(() => {
    const motionPreference = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    if (!motionPreference) return;
    let interval;
    const addFireflyPeriodically = () => {
      const newFirefly = createFirefly();
      setFireflies((currentFireflies) => [
        ...currentFireflies.slice(-14),
        newFirefly,
      ]);
    };

    // Avoid decorative timers when motion is reduced, including live preference changes.
    const syncMotionPreference = () => {
      clearInterval(interval);
      if (motionPreference.matches) {
        setFireflies([]);
      } else {
        interval = setInterval(addFireflyPeriodically, 1000);
      }
    };
    syncMotionPreference();
    motionPreference.addEventListener?.("change", syncMotionPreference);

    return () => {
      clearInterval(interval);
      motionPreference.removeEventListener?.("change", syncMotionPreference);
    };
  }, []);

  return (
    <div aria-hidden="true" className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
      {fireflies.map((firefly) => {
        return (
          <div
            key={firefly.id}
            className="absolute roudned-full w-[10px] h-[10px] bg-firefly-radial"
            style={{
              top: firefly.top,
              left: firefly.left,
              animation: `move ${firefly.animationDuration} infinite alternate`,
            }}
          ></div>
        );
      })}
    </div>
  );
};

export default FireFliesBackground;
