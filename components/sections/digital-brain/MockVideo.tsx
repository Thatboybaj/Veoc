"use client";

import { useEffect, useRef } from "react";
import { useInView, useReducedMotion } from "motion/react";

/**
 * Decorative muted clip inside the dashboard mock. It only loads and plays
 * while on screen, and stays on its first frame under reduced motion.
 */
export function MockVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const visible = useInView(ref, { margin: "200px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (visible && !reduce) video.play().catch(() => {});
    else video.pause();
  }, [visible, reduce]);

  return (
    <video
      ref={ref}
      src={`${src}#t=0.1`}
      muted
      loop
      playsInline
      preload="metadata"
      className="size-full object-cover"
    />
  );
}
