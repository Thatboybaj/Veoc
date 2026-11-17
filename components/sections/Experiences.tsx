"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { CaretLeftIcon, CaretRightIcon, QuotesIcon } from "@phosphor-icons/react";
import { experiences } from "@/data/home";
import { Reveal } from "../ui/Reveal";
import { GiantTicker, NewsTicker } from "../ui/Ticker";
import { noOrphan } from "@/lib/text";

const CARD = 285;
const GAP = 16;
const COPIES = 3;

/**
 * Testimonials. A native horizontal scroller (drag / swipe / keyboard) with
 * scroll-snap; the list is rendered three times and silently re-centred so it
 * loops in both directions like the reference slideshow.
 */
export function Experiences() {
  const scroller = useRef<HTMLUListElement>(null);
  const setWidth = experiences.items.length * (CARD + GAP);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    el.scrollLeft = setWidth;
    let timer: ReturnType<typeof setTimeout>;
    const recentre = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (el.scrollLeft < setWidth * 0.5) el.scrollLeft += setWidth;
        else if (el.scrollLeft > setWidth * 1.5) el.scrollLeft -= setWidth;
      }, 140);
    };
    el.addEventListener("scroll", recentre, { passive: true });
    return () => {
      el.removeEventListener("scroll", recentre);
      clearTimeout(timer);
    };
  }, [setWidth]);

  const step = (dir: 1 | -1) =>
    scroller.current?.scrollBy({ left: dir * (CARD + GAP), behavior: "smooth" });

  return (
    <section className="relative overflow-hidden bg-paper">
      {/* Rounded edge of the dark section above */}
      <div aria-hidden className="absolute inset-x-0 top-0 z-[9] h-5 rounded-b-2xl bg-ink" />

      <div className="flex flex-col gap-10 pt-[140px] pb-[60px] lg:pt-[170px]">
        <GiantTicker title={experiences.title} />
        <div className="px-gutter lg:pl-[50%] lg:pr-10">
          <Reveal className="flex flex-col items-start gap-[30px]">
            <p className="max-w-[440px] text-body font-light">{experiences.body}</p>
            <div className="flex gap-2">
              {([-1, 1] as const).map((dir) => (
                <button
                  key={dir}
                  type="button"
                  onClick={() => step(dir)}
                  aria-label={dir < 0 ? "Previous card" : "Next card"}
                  className="flex size-11 items-center justify-center rounded-full bg-ink text-paper transition-transform duration-200 ease-out-soft hover:scale-110 active:scale-95"
                >
                  {dir < 0 ? <CaretLeftIcon aria-hidden size={18} weight="bold" /> : <CaretRightIcon aria-hidden size={18} weight="bold" />}
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </div>

      <ul
        ref={scroller}
        tabIndex={0}
        aria-label={experiences.listLabel}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-5 px-5 [scrollbar-width:none] lg:scroll-pl-[50vw] lg:px-[50vw] [&::-webkit-scrollbar]:hidden"
      >
        {Array.from({ length: COPIES }, (_, copy) =>
          experiences.items.map((t) => (
            <li key={`${copy}-${t.name}`} aria-hidden={copy !== 1} className="shrink-0 snap-start">
              <Link
                href={experiences.href}
                tabIndex={copy === 1 ? 0 : -1}
                className="group relative flex h-[394px] w-[285px] flex-col justify-between rounded-2xl bg-surface p-2.5 text-ink transition-colors duration-300 hover:bg-ink hover:text-paper focus-visible:bg-ink focus-visible:text-paper"
              >
                <div className="flex h-11 w-fit items-center rounded-full bg-paper px-4 font-mono text-tag text-ink uppercase">
                  {t.tag}
                </div>
                <figure className="relative px-2.5 pt-5 pb-2.5">
                  <QuotesIcon aria-hidden size={24} weight="fill" className="absolute -top-3 left-2.5 opacity-10" />
                  <blockquote className="text-quote">{noOrphan(t.quote)}</blockquote>
                </figure>
                <div className="flex gap-2.5 px-2.5 pt-2.5 pb-5">
                  <span aria-hidden className="w-[3px] rounded-sm bg-current opacity-10" />
                  <div className="flex flex-col gap-1">
                    <p className="font-plex text-[0.8125rem] leading-[1.6] font-medium uppercase">{t.name}</p>
                    <p className="text-caption font-light opacity-70">{t.role}</p>
                  </div>
                </div>
              </Link>
            </li>
          )),
        )}
      </ul>

      <NewsTicker className="mt-[120px] pb-[30px] lg:mt-[180px]" />
    </section>
  );
}
