"use client";

import { Fragment } from "react";
import { motion, type Variants } from "motion/react";
import { ease, inView } from "@/lib/motion";

const word: Variants = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.8, ease: ease.outSoft } },
};

/**
 * Headline text whose words rise out of a mask. Place inside a heading.
 * Screen readers get the plain sentence; no-JS and reduced motion show it in place.
 */
export function SplitWords({
  text,
  className = "",
  delay = 0,
  onLoad = false,
}: {
  text: string;
  className?: string;
  delay?: number;
  onLoad?: boolean;
}) {
  const words = text.split(" ");
  return (
    <>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden
        className={className}
        initial="hidden"
        {...(onLoad ? { animate: "show" } : { whileInView: "show", viewport: inView })}
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05, delayChildren: delay } } }}
      >
        {words.map((w, i) => (
          <Fragment key={`${w}-${i}`}>
            <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-top">
              <motion.span data-reveal variants={word} className="inline-block">
                {w}
              </motion.span>
            </span>
            {i < words.length - 1 && " "}
          </Fragment>
        ))}
      </motion.span>
    </>
  );
}
