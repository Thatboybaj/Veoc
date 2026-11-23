"use client";

import { motion, type Transition, type Variants } from "motion/react";
import { dropDown, fade, inView, slideLeft, spring } from "@/lib/motion";

const variantsByName = { fade, slideLeft, dropDown } satisfies Record<string, Variants>;

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Seconds before the entrance starts */
  delay?: number;
  variant?: keyof typeof variantsByName;
  /** Animate on page load instead of when scrolled into view */
  onLoad?: boolean;
  transition?: Transition;
  as?: "div" | "li" | "span" | "section";
};

/**
 * One-shot entrance. Content is visible without JS (see <noscript> in layout)
 * and only fades — no movement — under prefers-reduced-motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  variant = "fade",
  onLoad = false,
  transition = variant === "slideLeft" ? spring.slide : spring.enter,
  as = "div",
}: RevealProps) {
  // Above-the-fold entrances run in CSS so headings and hero images paint before hydration.
  if (onLoad && variant !== "dropDown") {
    const Plain = as;
    return (
      <Plain
        data-reveal
        className={`reveal-load reveal-load-${variant} ${className ?? ""}`}
        style={{ animationDelay: `${delay}s` }}
      >
        {children}
      </Plain>
    );
  }

  const Tag = motion[as];
  return (
    <Tag
      data-reveal
      className={className}
      variants={variantsByName[variant]}
      initial="hidden"
      {...(onLoad ? { animate: "show" } : { whileInView: "show", viewport: inView })}
      transition={{ ...transition, delay }}
    >
      {children}
    </Tag>
  );
}
