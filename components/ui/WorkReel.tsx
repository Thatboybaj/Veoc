"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { PauseIcon, PlayIcon } from "@phosphor-icons/react";

export type ReelFrame = { src: string; project: string; alt: string };

type WorkReelProps = {
  frames: ReelFrame[];
  /** Time each frame holds, in ms */
  interval?: number;
  /** `sizes` for the frames, so the right file is fetched */
  sizes: string;
  className?: string;
  /** Show the project name and progress bars over the frames */
  captions?: boolean;
  /** Show a pause / play button (needed wherever the reel is the main content) */
  controls?: boolean;
  /** When false the reel holds its current frame (e.g. a closed dialog) */
  active?: boolean;
  /** Fetch the first frame eagerly (above-the-fold use) */
  priority?: boolean;
};

/**
 * A reel cut from still images: frames crossfade with a slow push-in, like a
 * showreel, without shipping a video file. Only the current and next frames
 * are mounted, so the network cost is two images at a time. It pauses while
 * off-screen or in a background tab, and holds still for reduced motion.
 */
export function WorkReel({
  frames,
  interval = 2800,
  sizes,
  className = "",
  captions = false,
  controls = false,
  active = true,
  priority = false,
}: WorkReelProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing = active && visible && !paused && !reduced;

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      const current = indexRef.current;
      indexRef.current = (current + 1) % frames.length;
      setPrev(current);
      setIndex(indexRef.current);
    }, interval);
    return () => window.clearInterval(id);
  }, [playing, interval, frames.length]);

  const next = (index + 1) % frames.length;
  const mounted = new Set([index, next, ...(prev === null ? [] : [prev])]);
  const fade = Math.min(900, interval / 3);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden bg-ink ${className}`}
      style={{ "--reel-hold": `${interval + fade}ms` } as React.CSSProperties}
    >
      {frames.map((frame, i) =>
        mounted.has(i) ? (
          <div
            key={frame.src}
            aria-hidden={i !== index}
            className="absolute inset-0 transition-opacity ease-in-out-soft"
            style={{ opacity: i === index ? 1 : 0, transitionDuration: `${fade}ms`, zIndex: i === index ? 2 : 1 }}
          >
            <Image
              src={frame.src}
              alt={i === index ? frame.alt : ""}
              fill
              sizes={sizes}
              priority={priority && i === 0}
              className={`object-cover ${i === index && !reduced ? "animate-reel-push" : ""}`}
              style={{ animationPlayState: playing ? "running" : "paused" }}
            />
          </div>
        ) : null,
      )}

      {captions && (
        <div className="absolute inset-x-0 bottom-0 z-[3] flex flex-col gap-3 bg-linear-to-t from-ink/80 to-ink/0 p-4 pt-12 lg:p-6 lg:pt-16">
          <p aria-live="polite" className="font-mono text-label text-paper uppercase">
            {frames[index].project}
          </p>
          <div aria-hidden className="flex gap-1">
            {frames.map((frame, i) => (
              <span key={frame.src} className="h-0.5 flex-1 overflow-hidden rounded-full bg-paper/25">
                <span
                  className={`block h-full bg-paper ${i === index && playing ? "animate-reel-progress" : ""}`}
                  style={{
                    width: i < index ? "100%" : i === index && !playing ? "100%" : undefined,
                    animationDuration: `${interval}ms`,
                  }}
                />
              </span>
            ))}
          </div>
        </div>
      )}

      {controls && (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play reel" : "Pause reel"}
          className="absolute left-3 top-3 z-[4] flex size-11 items-center justify-center rounded-full bg-ink/70 text-paper"
        >
          {paused ? <PlayIcon aria-hidden size={18} weight="fill" /> : <PauseIcon aria-hidden size={18} weight="fill" />}
        </button>
      )}
    </div>
  );
}
