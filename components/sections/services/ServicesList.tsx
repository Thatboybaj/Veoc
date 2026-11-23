"use client";

import Image from "next/image";
import { useState, type PointerEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { Service } from "@/data/services";
import { Reveal } from "../../ui/Reveal";

const PREVIEW_WIDTH = 320;
const follow = { stiffness: 260, damping: 30, mass: 0.5 };

/** The four offers. On desktop, hovering a row floats a related project cover by the cursor. */
export function ServicesList({ items, previews }: { items: Service[]; previews: Record<string, string> }) {
  const [active, setActive] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, follow);
  const y = useSpring(rawY, follow);

  const track = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    // Stay left of the description column so the preview never covers the copy.
    const row = event.currentTarget.getBoundingClientRect();
    const copyStart = row.left + (row.width * 789) / 1360;
    rawX.set(Math.min(event.clientX + 24, copyStart - PREVIEW_WIDTH - 16));
    rawY.set(Math.max(16, Math.min(event.clientY - 120, window.innerHeight - 256)));
  };

  return (
    <section aria-label="Services" className="bg-paper px-gutter pb-[90px] lg:pb-[140px]">
      <ul className="border-t border-ink/20" onPointerMove={track} onPointerLeave={() => setActive(null)}>
        {items.map((service, i) => (
          <li
            key={service.slug}
            onPointerEnter={(event) => event.pointerType === "mouse" && setActive(service.slug)}
            className="group relative border-b border-ink/20"
          >
            <span
              aria-hidden
              className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-ink transition-transform duration-500 ease-out-soft group-hover:scale-x-100 motion-reduce:transition-none"
            />
            <Reveal
              delay={i * 0.08}
              className="grid gap-5 pt-[30px] pb-[30px] lg:grid-cols-[minmax(0,789fr)_minmax(0,571fr)] lg:gap-0 lg:pt-[45px] lg:pb-[45px]"
            >
              <div className="flex items-baseline gap-[18px] transition-transform duration-500 ease-out-soft motion-reduce:transition-none lg:gap-10 lg:group-hover:translate-x-3">
                <span className="tabular text-caption font-bold text-ink/60 lg:text-body">{service.index}</span>
                <h2 className="text-[1.75rem] leading-[1.1] font-normal tracking-[-0.02em] lg:text-[2.5rem]">
                  {service.name}
                </h2>
              </div>
              <div className="flex flex-col gap-5">
                <p className="text-body text-ink/75 lg:text-body-lg">{service.sentence}</p>
                <ul className="flex flex-wrap gap-[5px] lg:gap-2.5" aria-label={`${service.name} deliverables`}>
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="rounded-[50px] bg-surface px-2.5 py-1 text-[0.75rem] leading-[1.1] text-ink/80 transition-colors duration-300 group-hover:bg-surface-strong lg:px-[15px] lg:py-1.5 lg:text-small lg:leading-[1.1]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      {!reduce && (
        <motion.div
          aria-hidden
          style={{ x, y, width: PREVIEW_WIDTH }}
          animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.92 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          initial={{ opacity: 0, scale: 0.92 }}
          className="pointer-events-none fixed top-0 left-0 z-50 hidden aspect-[4/3] overflow-hidden rounded-2xl bg-ink shadow-[0_24px_60px_rgb(0_0_0/0.3)] lg:block"
        >
          {items.map((service) => (
            <Image
              key={service.slug}
              src={previews[service.slug]}
              alt=""
              fill
              sizes={`${PREVIEW_WIDTH}px`}
              className={`object-cover object-top transition-opacity duration-300 ${active === service.slug ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </motion.div>
      )}
    </section>
  );
}
