"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { spring } from "@/lib/motion";

type AccordionProps<T> = {
  items: T[];
  /** Header content; receives open state */
  header: (item: T, index: number, open: boolean) => React.ReactNode;
  body: (item: T, index: number) => React.ReactNode;
  itemClassName?: (open: boolean) => string;
  className?: string;
  defaultOpen?: number;
};

/**
 * Single-open accordion. Size changes are animated with Motion's layout
 * (FLIP) animations, i.e. transforms rather than animating height.
 */
export function Accordion<T>({ items, header, body, itemClassName, className = "", defaultOpen = 0 }: AccordionProps<T>) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const id = useId();

  return (
    <ul className={className}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <motion.li
            key={i}
            layout
            transition={spring.ui}
            style={{ borderRadius: 20 }}
            className={`overflow-hidden ${itemClassName?.(isOpen) ?? ""}`}
          >
            <motion.div layout="position" transition={spring.ui}>
              <button
                type="button"
                id={`${id}-h-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-p-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="block w-full text-left focus-visible:-outline-offset-4"
              >
                {header(item, i, isOpen)}
              </button>
            </motion.div>
            <AnimatePresence initial={false} mode="popLayout">
              {isOpen && (
                <motion.div
                  key="panel"
                  id={`${id}-p-${i}`}
                  role="region"
                  aria-labelledby={`${id}-h-${i}`}
                  layout="position"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.1 } }}
                  transition={{ ...spring.ui, delay: 0.1 }}
                >
                  {body(item, i)}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.li>
        );
      })}
    </ul>
  );
}
