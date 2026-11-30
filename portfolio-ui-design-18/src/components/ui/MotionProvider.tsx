"use client";

import { MotionConfig } from "framer-motion";

/** Keep decorative transitions aligned with the user's motion preference. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
