"use client";

import { MotionConfig } from "motion/react";
import { CursorLabel } from "./CursorLabel";

/** `reducedMotion="user"` keeps opacity fades but drops transforms for users who ask for less motion. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      {children}
      <CursorLabel />
    </MotionConfig>
  );
}
