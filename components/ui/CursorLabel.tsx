"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

const follow = { stiffness: 420, damping: 36, mass: 0.4 };

/** A pill that trails the mouse over any element with `data-cursor="Label"`. Mouse only. */
export function CursorLabel() {
  const [label, setLabel] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, follow);
  const y = useSpring(rawY, follow);

  useEffect(() => {
    if (reduce || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const move = (event: PointerEvent) => {
      rawX.set(event.clientX);
      rawY.set(event.clientY);
      const target = event.target instanceof Element ? event.target.closest("[data-cursor]") : null;
      setLabel(target?.getAttribute("data-cursor") ?? null);
    };
    const leave = () => setLabel(null);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [reduce, rawX, rawY]);

  return (
    <motion.div aria-hidden style={{ x, y }} className="pointer-events-none fixed top-0 left-0 z-[60]">
      <AnimatePresence>
        {label && (
          <motion.span
            key={label}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink px-5 py-3 font-display text-small font-medium whitespace-nowrap text-paper"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
