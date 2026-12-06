"use client";

import type { PointerEvent } from "react";
import { servicesWhy } from "@/data/services";
import { Reveal } from "../../ui/Reveal";
import { ServicesHeading } from "./ServicesHeading";
import { noOrphan } from "@/lib/text";

const spotlight = (event: PointerEvent<HTMLDivElement>) => {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--x", `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty("--y", `${event.clientY - box.top}px`);
};

/** Four reasons on dark cards with a light that follows the cursor. */
export function ServicesWhy() {
  return (
    <section className="flex flex-col gap-10 bg-paper px-gutter pb-[90px] lg:gap-14 lg:pb-[140px]">
      <ServicesHeading label={servicesWhy.label} title={servicesWhy.title} />
      <ul className="grid gap-2.5 md:grid-cols-2 lg:grid-cols-4">
        {servicesWhy.items.map((item, i) => (
          <Reveal as="li" key={item.title} delay={i * 0.08}>
            <div
              onPointerMove={spotlight}
              className="group relative flex h-full min-h-[260px] flex-col justify-between gap-10 overflow-hidden rounded-2xl bg-ink p-6 text-paper lg:min-h-[340px] lg:p-7"
            >
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(300px_circle_at_var(--x,50%)_var(--y,50%),rgb(255_255_255/0.14),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span className="tabular relative text-small font-bold text-paper/70">{String(i + 1).padStart(2, "0")}</span>
              <div className="relative flex flex-col gap-2.5">
                <h3 className="text-h4 font-medium">{noOrphan(item.title)}</h3>
                <p className="text-small font-light text-paper/80">{item.body}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
