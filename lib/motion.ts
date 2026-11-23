import type { Transition, Variants } from "motion/react";

/**
 * Shared motion tokens. Values are taken from the reference's Framer
 * animation config (springs with stiffness 400 / damping ~64, 0.4–1 s
 * bounce-less springs, 0.1 s staggers).
 */
export const ease = {
  outSoft: [0.16, 1, 0.3, 1] as const,
  inOutSoft: [0.44, 0, 0.26, 1] as const,
};

export const spring = {
  /** Default entrance: over-damped spring, settles in ~0.5 s */
  enter: { type: "spring", stiffness: 400, damping: 64, mass: 1 } as Transition,
  /** Slide-in entrances (team cards, product card) */
  slide: { type: "spring", stiffness: 400, damping: 61, mass: 1 } as Transition,
  /** UI state changes: accordions, toggles, hovers */
  ui: { type: "spring", bounce: 0, duration: 0.4 } as Transition,
  uiBouncy: { type: "spring", bounce: 0.2, duration: 0.4 } as Transition,
  slow: { type: "spring", bounce: 0, duration: 1 } as Transition,
};

export const stagger = 0.1;

/** Viewport config for one-shot entrances */
export const inView = { once: true, amount: 0.2 } as const;

export const fade: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export const slideLeft: Variants = {
  hidden: { opacity: 0, x: 150 },
  show: { opacity: 1, x: 0 },
};

export const dropDown: Variants = {
  hidden: { opacity: 0, y: -100 },
  show: { opacity: 1, y: 0 },
};
