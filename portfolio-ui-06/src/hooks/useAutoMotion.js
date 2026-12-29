import { useEffect, useRef, useState } from 'react';
import { useMotionPreference } from './useMotionPreference';

// Automatic motion runs only while visible, permitted, and not being inspected.
export default function useAutoMotion(sectionSelector) {
  const ref = useRef(null);
  const activeTouches = useRef(new Set());
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [touching, setTouching] = useState(false);
  const [pageVisible, setPageVisible] = useState(() => !document.hidden);
  const reduced = useMotionPreference();

  useEffect(() => {
    if (!window.IntersectionObserver) return undefined;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0 });
    const target = sectionSelector ? ref.current?.closest(sectionSelector) : ref.current;
    if (target) observer.observe(target);
    return () => observer.disconnect();
  }, [sectionSelector]);
  useEffect(() => {
    const update = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);
  useEffect(() => {
    // Keep motion paused until every touch that began in this region ends.
    const endTouches = (event) => {
      Array.from(event.changedTouches).forEach((touch) => activeTouches.current.delete(touch.identifier));
      if (activeTouches.current.size === 0) setTouching(false);
    };
    document.addEventListener('touchend', endTouches);
    document.addEventListener('touchcancel', endTouches);
    return () => {
      document.removeEventListener('touchend', endTouches);
      document.removeEventListener('touchcancel', endTouches);
    };
  }, []);

  const interaction = {
    onPointerEnter: (event) => { if (event.pointerType === 'mouse') setHovered(true); },
    onPointerLeave: (event) => { if (event.pointerType === 'mouse') setHovered(false); },
    onFocusCapture: (event) => setFocused(event.target.matches(':focus-visible')),
    onPointerDownCapture: () => setFocused(false),
    onKeyDownCapture: () => setFocused(true),
    onBlurCapture: (event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); },
    onTouchStart: (event) => {
      Array.from(event.changedTouches).forEach((touch) => activeTouches.current.add(touch.identifier));
      setTouching(true);
    },
  };
  return { ref, inView, reduced, paused, setPaused, interaction, running: inView && pageVisible && !paused && !hovered && !focused && !touching && !reduced };
}
