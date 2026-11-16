"use client";

import { MotionConfig } from "motion/react";

/** `reducedMotion="user"` keeps opacity fades but drops transforms for users who ask for less motion. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
