"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { CaseMockup } from "@/data/mockups";
import { SHOT_QUALITY } from "@/lib/image";
import { autoplayAllowed, canHover, reducedMotion, registerTouchPreview } from "@/lib/mockupPlayback";

const FADE_MS = 300;
/** Touch previews start by themselves, so they must end within 5s (WCAG 2.2.2). Leaves room for the fade and a busy device. */
const TOUCH_PLAY_MS = 4000;

type MockupVideoProps = {
  mockup: CaseMockup;
  /** Pass "" when the surrounding link already has a label */
  alt?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/**
 * Mockup still with its preview clip on top, for use inside a link. The clip plays while
 * the link is hovered or has keyboard focus; on touch it plays once when mostly in view.
 * It downloads only when first played, and any failure leaves the still showing.
 * Fills its positioned parent.
 */
export function MockupVideo({ mockup, alt = mockup.alt, sizes, priority, className = "" }: MockupVideoProps) {
  const root = useRef<HTMLDivElement>(null);
  const clip = useRef<HTMLVideoElement>(null);
  const preview = mockup.video?.preview;
  const position = { objectPosition: mockup.focus };

  useEffect(() => {
    const box = root.current;
    const video = clip.current;
    if (!box || !video || !preview) return;

    const hover = canHover();
    const motion = reducedMotion();
    let wanted = false;
    let failed = false;
    let rewindTimer: number | undefined;
    let stopTimer: number | undefined;

    // Visibility lives on the element, so playback never re-renders React.
    const stop = () => {
      wanted = false;
      window.clearTimeout(stopTimer);
      stopTimer = undefined;
      delete video.dataset.playing;
      video.pause();
      // Rewind once the fade is over, so the jump is never seen.
      window.clearTimeout(rewindTimer);
      rewindTimer = window.setTimeout(() => {
        if (video.readyState > 0) video.currentTime = 0;
      }, FADE_MS);
    };

    const play = () => {
      if (wanted || failed || !autoplayAllowed()) return;
      wanted = true;
      window.clearTimeout(rewindTimer);
      if (!video.getAttribute("src")) video.src = preview;
      video.loop = hover;
      // Rejects when a quick leave interrupts it or the browser blocks playback: keep the still.
      video.play().catch((error: DOMException) => {
        if (error.name !== "AbortError") wanted = false;
      });
    };

    const onPlaying = () => {
      if (!wanted) return video.pause();
      video.dataset.playing = "";
      if (!hover) stopTimer ??= window.setTimeout(stop, TOUCH_PLAY_MS);
    };

    const onError = () => {
      failed = true;
      stop();
    };

    const events = new AbortController();
    const { signal } = events;
    video.addEventListener("playing", onPlaying, { signal });
    video.addEventListener("ended", stop, { signal });
    video.addEventListener("error", onError, { signal });
    motion.addEventListener("change", () => motion.matches && stop(), { signal });

    let unregister: (() => void) | undefined;
    if (hover) {
      const link: HTMLElement = box.closest("a") ?? box;
      let hovered = false;
      let focused = false;
      const update = () => (hovered || focused ? play() : stop());
      link.addEventListener(
        "pointerenter",
        (event) => {
          hovered = event.pointerType === "mouse";
          update();
        },
        { signal },
      );
      link.addEventListener("pointerleave", () => { hovered = false; update(); }, { signal });
      link.addEventListener("focus", () => { focused = link.matches(":focus-visible"); update(); }, { signal });
      link.addEventListener("blur", () => { focused = false; update(); }, { signal });
    } else {
      unregister = registerTouchPreview(box, { play, stop });
    }

    // Also runs when Next hides this page after a navigation (Activity keeps the DOM alive).
    return () => {
      unregister?.();
      events.abort();
      stop();
    };
  }, [preview]);

  return (
    <div ref={root} className={`absolute inset-0 ${className}`}>
      <Image
        src={mockup.still}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        quality={SHOT_QUALITY}
        style={position}
        className="object-cover"
      />
      {preview && (
        <video
          ref={clip}
          muted
          playsInline
          loop
          preload="none"
          aria-hidden
          tabIndex={-1}
          disablePictureInPicture
          style={position}
          className="pointer-events-none absolute inset-0 size-full object-cover opacity-0 transition-opacity duration-300 data-playing:opacity-100"
        />
      )}
    </div>
  );
}
