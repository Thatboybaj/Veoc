"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { CheckIcon } from "@phosphor-icons/react";
import { pricing } from "@/data/home";
import { spring } from "@/lib/motion";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { GiantTicker, NewsTicker } from "../ui/Ticker";

const money = new Intl.NumberFormat("en-US");

export function Pricing() {
  const [retainer, setRetainer] = useState(true);
  const t = pricing.toggle;

  return (
    <section id="pricing" className="relative scroll-mt-10 bg-paper">
      <div className="flex flex-col gap-10 pt-[120px] pb-[60px] lg:pt-[150px]">
        <GiantTicker title={pricing.title} />
        <Reveal className="flex flex-col-reverse gap-8 px-gutter lg:flex-row lg:items-end lg:gap-0">
          <div className="flex items-center gap-4 text-small font-light lg:w-1/2">
            <span>{t.project}</span>
            <button
              type="button"
              role="switch"
              aria-checked={retainer}
              aria-label="Show retainer pricing"
              onClick={() => setRetainer((v) => !v)}
              className="relative flex h-11 w-[50px] items-center"
            >
              <span className="h-[22px] w-full rounded-full bg-surface shadow-[inset_0_0_0_1px_rgb(26_26_26/0.1)]" />
              <motion.span
                animate={{ x: retainer ? 21 : 0 }}
                transition={spring.uiBouncy}
                className="absolute left-0 flex size-7 items-center justify-center rounded-full bg-ink text-paper"
              >
                <CheckIcon aria-hidden size={16} />
              </motion.span>
            </button>
            <span>
              {t.retainer} <span className="ml-1.5 text-caption text-ink/60">{t.note}</span>
            </span>
          </div>
          <p className="max-w-[380px] text-body font-light lg:w-1/2">{pricing.body}</p>
        </Reveal>
      </div>

      <Reveal className="px-gutter pb-10">
        <ul className="grid gap-5 grayscale lg:grid-cols-4 lg:gap-px lg:overflow-hidden lg:rounded-[21px] lg:bg-ink/10 lg:p-px">
          {pricing.plans.map((plan, i) => {
            const dark = plan.featured;
            const price = retainer ? plan.retainer : plan.project;
            return (
              <li
                key={plan.name}
                className={`relative flex flex-col overflow-hidden rounded-2xl shadow-[0_0_0_1px_rgb(26_26_26/0.1)] lg:rounded-none lg:shadow-none ${
                  dark ? "bg-ink text-paper" : "bg-paper text-ink"
                } ${i === 0 ? "lg:rounded-l-2xl" : ""} ${i === pricing.plans.length - 1 ? "lg:rounded-r-2xl" : ""}`}
              >
                <Image
                  aria-hidden
                  src={pricing.texture}
                  alt=""
                  fill
                  sizes="(min-width: 1200px) 340px, 100vw"
                  className={`object-cover [mask-image:linear-gradient(148deg,transparent,#000_40%)] ${dark ? "opacity-40 invert" : "opacity-[.29]"}`}
                />
                <div className="relative flex flex-col gap-[30px] py-[30px] pl-6">
                  <h3 className="text-[1.875rem] leading-[1.2] font-semibold tracking-normal">{plan.name}</h3>
                  <div className="flex flex-col gap-2.5">
                    <p className="flex items-center gap-2 text-h2 font-light">
                      <span className="tabular inline-flex overflow-hidden">
                        $
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.span
                            key={price}
                            initial={{ y: "60%", opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: "-60%", opacity: 0 }}
                            transition={spring.ui}
                            className="inline-block"
                          >
                            {money.format(price)}
                          </motion.span>
                        </AnimatePresence>
                      </span>
                      <span className="text-small font-light opacity-60">{retainer ? pricing.unit.retainer : pricing.unit.project}</span>
                    </p>
                    <p className="text-small font-light">{retainer ? pricing.billing.retainer : pricing.billing.project}</p>
                  </div>
                </div>
                <div className={`relative flex flex-col items-start gap-[25px] px-6 py-5 ${dark ? "bg-paper/8" : "bg-surface/80"}`}>
                  <p className="max-w-[170px] text-body leading-normal tracking-normal">{plan.summary}</p>
                  <Button href={pricing.cta.href} size="sm" variant={dark ? "light" : "secondary"}>
                    {pricing.cta.label}
                  </Button>
                </div>
                <ul className="relative flex flex-col gap-2.5 pt-[46px] pr-[30px] pb-10 pl-6 text-small font-light">
                  {plan.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </Reveal>

      <NewsTicker className="mt-[80px] pb-5 lg:mt-[140px]" />
    </section>
  );
}
