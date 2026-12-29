import React, { createContext, useContext, useEffect, useState } from 'react';

const MotionPreference = createContext(true);

// A single subscription keeps automatic and viewport motion in sync.
export function MotionPreferenceProvider({ children }) {
  const [reduced, setReduced] = useState(() => {
    if (!window.matchMedia) return true;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    return media.matches || (!media.addEventListener && !media.addListener);
  });

  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = (event) => setReduced(event.matches);
    if (media.addEventListener) {
      media.addEventListener('change', update);
      return () => media.removeEventListener('change', update);
    }
    if (media.addListener) {
      media.addListener(update);
      return () => media.removeListener(update);
    }
    return undefined;
  }, []);

  return <MotionPreference.Provider value={reduced}>{children}</MotionPreference.Provider>;
}

export const useMotionPreference = () => useContext(MotionPreference);
