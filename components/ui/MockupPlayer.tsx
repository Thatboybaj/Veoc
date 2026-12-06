"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CaseMockup } from "@/data/mockups";
import { SHOT_QUALITY } from "@/lib/image";
import { autoplayAllowed, reducedMotion } from "@/lib/mockupPlayback";

// 2880x2160 at 60fps needs HEVC Main level 5.1 and H.264 High level 5.2.
const HEVC = 'video/mp4; codecs="hvc1.1.6.L153.90"';
const H264 = 'video/mp4; codecs="avc1.640034"';

type MockupPlayerProps = {
  still: string;
  video: NonNullable<CaseMockup["video"]>;
  /** Names the video for assistive tech, e.g. "Scaleon mockup video" */
  label: string;
  sizes: string;
};

/**
 * Full-quality mockup video with its still as the poster. It loops while on screen until
 * the visitor pauses it. With reduced motion or Save-Data it waits for the play button.
 */
export function MockupPlayer({ still, video: src, label, sizes }: MockupPlayerProps) {
  const clip = useRef<HTMLVideoElement>(null);
  /** What the visitor last chose. Undefined until they use the button. */
  const choice = useRef<"play" | "pause">(undefined);
  const [running, setRunning] = useState(false);
  const [shown, setShown] = useState(false);
  const [failed, setFailed] = useState(false);

  const play = () => {
    const video = clip.current;
    if (!video) return;
    setRunning(true);
    video.play().catch((error: DOMException) => {
      // AbortError: a pause or a source change took over, and that code sets the state.
      if (error.name !== "AbortError" && video.paused) setRunning(false);
    });
  };

  const pause = () => {
    clip.current?.pause();
    setRunning(false);
  };

  useEffect(() => {
    const video = clip.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) pause();
        else if (choice.current === "play" || (!choice.current && autoplayAllowed())) play();
      },
      { threshold: 0.35 },
    );
    observer.observe(video);

    const motion = reducedMotion();
    const onMotion = () => {
      if (motion.matches && choice.current !== "play") pause();
    };
    motion.addEventListener("change", onMotion);

    return () => {
      observer.disconnect();
      motion.removeEventListener("change", onMotion);
      video.pause();
      setRunning(false);
    };
  }, []);

  const toggle = () => {
    choice.current = running ? "pause" : "play";
    if (running) pause();
    else play();
  };

  const fail = () => {
    setFailed(true);
    setRunning(false);
  };

  /** A device can claim HEVC support and still fail to decode 4K: try H.264 once. */
  const onError = () => {
    const video = clip.current;
    if (!video?.currentSrc.endsWith(src.hevc)) return fail();
    setShown(false);
    video.src = src.h264;
    play();
  };

  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink">
      {/* Same picture as the stage above, so it is hidden from assistive tech. */}
      <Image src={still} alt="" fill sizes={sizes} quality={SHOT_QUALITY} className="object-cover" />
      {!failed && (
        <>
          <video
            ref={clip}
            muted
            loop
            playsInline
            preload="none"
            aria-label={label}
            onPlaying={() => setShown(true)}
            onError={onError}
            className={`absolute inset-0 size-full object-cover transition-opacity duration-500 motion-reduce:transition-none ${
              shown ? "opacity-100" : "opacity-0"
            }`}
          >
            <source src={src.hevc} type={HEVC} />
            {/* A source that fails to load reports here, not on the video. */}
            <source src={src.h264} type={H264} onError={fail} />
          </video>
          <button
            type="button"
            onClick={toggle}
            aria-label={`${running ? "Pause" : "Play"} ${label}`}
            className="absolute right-3 bottom-3 flex size-12 items-center justify-center rounded-full bg-paper text-ink shadow-[0_0_0_1.5px_var(--color-ink)] transition-colors hover:bg-surface focus-visible:rounded-full focus-visible:outline-3 focus-visible:-outline-offset-6 focus-visible:outline-ink lg:right-5 lg:bottom-5"
          >
            <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              {running ? <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" /> : <path d="M4 1.8v12.4L14 8z" />}
            </svg>
          </button>
        </>
      )}
    </div>
  );
}
