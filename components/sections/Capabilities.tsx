"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { capabilities } from "@/data/home";
import { spring } from "@/lib/motion";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";

export function Capabilities() {
  const [active, setActive] = useState(0);
  const c = capabilities;

  return (
    <div id="capabilities" className="scroll-mt-10 text-paper">
      <div className="flex flex-col gap-[60px] px-gutter pt-[150px] lg:flex-row lg:gap-0 lg:pt-[250px]">
        <div className="flex flex-col justify-between gap-10 lg:h-[630px] lg:w-1/2 lg:pr-[70px]">
          <Reveal className="flex max-w-[500px] flex-col gap-[50px]">
            <SectionLabel tone="dark">{c.label}</SectionLabel>
            <p className="text-body font-light">{c.body}</p>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col items-start gap-10">
            <h2 className="max-w-[600px] text-h2 font-medium">{c.title}</h2>
            <Button href={c.cta.href} variant="secondary">
              {c.cta.label}
            </Button>
          </Reveal>
        </div>

        {/* Expanding cards: horizontal on desktop, stacked on small screens */}
        <Reveal delay={0.2} className="lg:w-1/2">
          <ul className="flex flex-col gap-2.5 lg:h-[630px] lg:flex-row">
            {c.items.map((item, i) => {
              const open = i === active;
              return (
                <motion.li
                  key={item.index}
                  layout
                  transition={spring.ui}
                  onMouseEnter={() => setActive(i)}
                  className={`relative overflow-hidden rounded-2xl border border-paper/10 ${
                    open ? "h-[560px] lg:h-auto lg:flex-1" : "h-[57px] bg-paper/4 lg:h-auto lg:w-[90px]"
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    className="absolute inset-0 z-[3] rounded-2xl text-left focus-visible:-outline-offset-4"
                  >
                    <span className="sr-only">{item.title}</span>
                  </button>

                  <motion.span
                    layout="position"
                    className={`absolute top-3.5 z-[1] flex h-10 items-center rounded-full font-mono text-label font-extralight uppercase ${
                      open
                        ? "right-3.5 border border-paper/10 px-5"
                        : "left-5 lg:left-1/2 lg:-translate-x-1/2 text-paper/80"
                    }`}
                  >
                    {item.index}
                  </motion.span>

                  <AnimatePresence initial={false} mode="popLayout">
                    {open ? (
                      <motion.div
                        key="open"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3, delay: 0.1 }}
                        className="flex h-full min-w-[300px] flex-col"
                      >
                        <div className="flex flex-col gap-5 pt-[30px] pr-[70px] pl-[30px]">
                          <h3 className="max-w-[350px] text-h3 font-medium">{item.title}</h3>
                          <p className="max-w-[380px] text-small font-light">{item.body}</p>
                        </div>
                        <div className="relative flex flex-1 items-center justify-center">
                          <Image
                            aria-hidden
                            src={c.grid}
                            alt=""
                            fill
                            sizes="480px"
                            className="object-cover opacity-[.18] [mask-image:linear-gradient(0deg,#000_70%,transparent)]"
                          />
                          <Image
                            src={item.art}
                            alt=""
                            width={270}
                            height={270}
                            className="relative size-[270px]"
                          />
                        </div>
                      </motion.div>
                    ) : (
                      <motion.p
                        key="closed"
                        aria-hidden
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="absolute inset-y-0 left-[72px] flex items-center font-mono text-[0.8125rem] uppercase whitespace-nowrap text-paper/70 lg:inset-x-0 lg:top-auto lg:bottom-[30px] lg:left-0 lg:justify-center lg:[writing-mode:vertical-rl] lg:rotate-180"
                      >
                        {item.title}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </motion.li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </div>
  );
}
