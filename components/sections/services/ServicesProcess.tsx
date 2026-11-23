"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll } from "motion/react";
import { servicesProcess } from "@/data/services";
import { media } from "@/data/site";
import { ServicesHeading } from "./ServicesHeading";

/** Five steps scroll past a pinned image that follows the active step. Stacks below 1200px. */
export function ServicesProcess() {
  const { steps } = servicesProcess;
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 50%", "end 50%"] });

  useEffect(() => {
    const nodes = Array.from(list.current?.children ?? []);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(nodes.indexOf(entry.target));
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="flex flex-col gap-10 bg-paper px-gutter pb-[90px] lg:gap-16 lg:pb-[140px]">
      <ServicesHeading label={servicesProcess.label} title={servicesProcess.title} />
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div aria-hidden className="sticky top-[100px] hidden h-[calc(100svh-130px)] max-h-[680px] overflow-hidden rounded-2xl bg-ink lg:block">
          {steps.map((step, i) => (
            <Image
              key={step.title}
              src={media(step.image)}
              alt=""
              fill
              sizes="50vw"
              className={`object-cover transition-[opacity,scale] duration-700 ease-out-soft motion-reduce:transition-none ${
                active === i ? "scale-100 opacity-100" : "scale-105 opacity-0"
              }`}
            />
          ))}
          <span className="tabular absolute bottom-5 left-5 rounded-full bg-paper px-4 py-2 font-display text-small font-medium text-ink">
            {String(active + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
          </span>
        </div>

        <div className="relative lg:pl-10">
          <span aria-hidden className="absolute inset-y-0 left-0 hidden w-px bg-ink/15 lg:block" />
          <motion.span
            aria-hidden
            style={{ scaleY: scrollYProgress }}
            className="absolute inset-y-0 left-0 hidden w-px origin-top bg-ink lg:block"
          />
          <ol ref={list} className="flex flex-col gap-10 lg:gap-0">
            {steps.map((step, i) => (
              <li key={step.title} className="flex flex-col gap-5 lg:min-h-[58svh] lg:justify-center">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ink lg:hidden">
                  <Image src={media(step.image)} alt="" fill sizes="100vw" className="object-cover" />
                </div>
                <span className="tabular text-small font-bold text-ink/60">{String(i + 1).padStart(2, "0")}</span>
                <h3
                  className={`text-h3 font-normal transition-colors duration-300 ${
                    active === i ? "text-ink" : "text-ink lg:text-ink/65"
                  }`}
                >
                  {step.title}
                </h3>
                <p className="max-w-[440px] text-body font-light text-ink/75">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
