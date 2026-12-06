"use client";

import { useInView, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { SHOT_QUALITY } from "@/lib/image";

type Person = { role: string; photo: string; alt: string };

const corners = ["left-[11px] top-[11px]", "right-[11px] top-[11px]", "right-[11px] bottom-[11px]", "left-[11px] bottom-[11px]"];

/**
 * Square viewfinder that crossfades through team portraits, with the team name
 * and the current person's role underneath. It only advances while on screen,
 * and stays on the first portrait when the visitor prefers reduced motion.
 */
export function TeamCycle({ label, people, interval = 2600 }: { label: string; people: Person[]; interval?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!inView || reduce || people.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % people.length), interval);
    return () => window.clearInterval(id);
  }, [inView, reduce, people.length, interval]);

  const current = people[index];

  return (
    <div ref={ref} className="flex flex-col gap-[30px]">
      <div className="relative aspect-square w-full max-w-[320px] overflow-hidden rounded-2xl bg-paper/5">
        {people.map((person, i) => (
          <Image
            key={person.photo}
            src={person.photo}
            alt={i === index ? person.alt : ""}
            aria-hidden={i !== index}
            fill
            sizes="320px"
            quality={SHOT_QUALITY}
            className={`object-cover object-[50%_14%] transition-opacity duration-700 ease-out-soft ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
        {/* Viewfinder frame */}
        <div aria-hidden className="absolute inset-2.5 rounded-lg border border-paper/30">
          {corners.map((pos) => (
            <svg key={pos} viewBox="0 0 14 14" className={`absolute size-3.5 text-paper/70 ${pos}`}>
              <path d="M7 0v14M0 7h14" stroke="currentColor" />
            </svg>
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <p className="font-mono text-label font-light uppercase">{label}</p>
        <p className="text-caption font-light text-paper/70">{current.role}</p>
      </div>
    </div>
  );
}
