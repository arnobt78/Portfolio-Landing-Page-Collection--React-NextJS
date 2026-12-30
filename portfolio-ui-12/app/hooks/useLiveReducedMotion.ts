"use client";

import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  if (typeof window.matchMedia !== "function") return () => {};
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function getSnapshot() {
  return typeof window.matchMedia !== "function" || window.matchMedia(query).matches;
}

// Prefer a static server render until the browser's preference is known.
export function useLiveReducedMotion() {
  return useSyncExternalStore(subscribe, getSnapshot, () => true);
}
