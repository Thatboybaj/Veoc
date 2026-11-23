"use client";

import { useEffect, useRef } from "react";
import { site } from "@/data/site";
import { Asterisk, LogoMark } from "./LogoMark";

type TickerProps = {
  children: React.ReactNode;
  /** Pixels per second (measured on the reference: logos 20, giant 28, news 62) */
  speed?: number;
  gap?: number;
  /** Fade the edges with a mask, as a percentage of the width */
  fade?: number;
  className?: string;
  /** Run left to right */
  reverse?: boolean;
};

/**
 * Infinite marquee. Two copies of the content sit side by side and the track
 * slides by exactly one copy (transform only). Duration is derived from the
 * measured width so the speed is constant at every breakpoint. Pauses on hover.
 */
export function Ticker({ children, speed = 28, gap = 60, fade = 0, className = "", reverse = false }: TickerProps) {
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => el.style.setProperty("--ticker-duration", `${el.scrollWidth / 2 / speed}s`);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [speed]);

  const mask = fade
    ? `linear-gradient(90deg, transparent 0%, #000 ${fade}%, #000 ${100 - fade}%, transparent 100%)`
    : undefined;

  return (
    <div className={`group/ticker overflow-hidden ${className}`} style={{ maskImage: mask, WebkitMaskImage: mask }}>
      <div
        ref={track}
        className={`animate-ticker flex w-max will-change-transform group-hover/ticker:[animation-play-state:paused] ${
          reverse ? "[animation-direction:reverse]" : ""
        }`}
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex shrink-0 items-center"
            style={{ gap, paddingRight: gap }}
          >
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}

/** 200 px heading that scrolls sideways with a spinning asterisk between repeats. */
export function GiantTicker({ title, as: Tag = "h2" }: { title: string; as?: "h1" | "h2" }) {
  return (
    <div className="w-full">
      <Tag className="sr-only">{title}</Tag>
      <Ticker speed={28} gap={60} className="w-full" >
        {[0, 1, 2].map((i) => (
          <div key={i} aria-hidden className="flex items-center gap-[60px]">
            <span className="font-display text-giant font-normal whitespace-nowrap [font-variation-settings:normal]">{title}</span>
            <Asterisk className="animate-spin-slow size-[96px] text-surface lg:size-[151px]" />
          </div>
        ))}
      </Ticker>
    </div>
  );
}

/** One-line announcement strip. */
export function NewsTicker({ className = "" }: { className?: string }) {
  return (
    <Ticker speed={62} gap={100} fade={4} className={className}>
      {[0, 1].map((i) => (
        <div key={i} className="flex items-center gap-[100px] text-small leading-[1.4] whitespace-nowrap">
          <span className="flex items-center gap-2.5">
            <LogoMark className="h-5 w-auto" />
            {site.news.tag}
          </span>
          <span>{site.news.text}</span>
        </div>
      ))}
    </Ticker>
  );
}
