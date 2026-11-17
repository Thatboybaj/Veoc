"use client";

import { useEffect, useRef } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";

type ScrollTextProps = {
  text: string;
  /** Characters that are already lit before scrolling starts */
  litUntil?: number;
  className?: string;
  as?: "p" | "h2";
};

/**
 * Copy that lights up letter by letter as it travels up the viewport
 * (progress 0 when its top is at 75% of the viewport, 1 at 15% — the
 * reference's offsets). One scroll listener writes a single CSS variable;
 * each letter derives its own opacity from it, so there is no per-letter JS.
 * Without JS (or with reduced motion) the text is simply fully lit.
 */
export function ScrollText({ text, litUntil = 0, className = "", as: Tag = "p" }: ScrollTextProps) {
  const ref = useRef<HTMLParagraphElement & HTMLHeadingElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "start 0.15"] });
  const total = text.length;

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    ref.current?.style.setProperty("--lit", String(litUntil + p * (total - litUntil)));
  });

  // Sync once on mount (the change event only fires on scroll).
  useEffect(() => {
    ref.current?.style.setProperty(
      "--lit",
      String(litUntil + scrollYProgress.get() * (total - litUntil)),
    );
  }, [litUntil, scrollYProgress, total]);

  // The last two words share one unbreakable group, so the final line never
  // holds a single orphaned word.
  const words = text.split(" ");
  if (words.length > 2) words.push(`${words.splice(-2).join(" ")}`);

  let index = 0;
  return (
    <Tag ref={ref} className={`text-pretty ${className}`} style={{ "--lit": total } as React.CSSProperties}>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="motion-reduce:[&_span]:!opacity-100">
        {words.map((word, w) => {
          const start = index;
          index += word.length + 1;
          return (
            <span key={w} className="inline-block whitespace-pre">
              {[...word].map((char, c) => (
                <span
                  key={c}
                  style={{ opacity: `clamp(0.1, calc(var(--lit) - ${start + c}), 1)` }}
                >
                  {char}
                </span>
              ))}{" "}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
