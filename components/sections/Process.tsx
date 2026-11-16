"use client";

import Image from "next/image";
import { process } from "@/data/home";
import { Accordion } from "../ui/Accordion";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";

export function Process() {
  return (
    <div className="flex flex-col gap-[50px]">
      <Reveal>
        <SectionLabel tone="dark" mark="end">
          {process.label}
        </SectionLabel>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="max-w-[800px] text-h2 font-medium">{process.title}</h2>
      </Reveal>

      <Reveal delay={0.2} className="flex flex-col gap-2.5 lg:flex-row">
        <div className="relative flex h-[445px] items-center justify-center overflow-hidden rounded-2xl border border-paper/10 lg:w-[400px] lg:shrink-0">
          <Image aria-hidden src={process.grid} alt="" fill sizes="400px" className="object-cover opacity-[.17]" />
          <Image src={process.art} alt="" width={300} height={300} className="relative size-[300px]" />
        </div>
        <Accordion
          items={process.steps}
          className="flex flex-1 flex-col gap-2.5"
          itemClassName={(open) =>
            `border transition-colors duration-300 ${open ? "border-transparent bg-paper/4" : "border-paper/10 hover:bg-paper/4"}`
          }
          header={(step, i, open) => (
            <span className="flex items-start gap-[30px] p-[30px]">
              <span className="tabular text-small font-light text-paper/50">{`// ${String(i + 1).padStart(2, "0")}`}</span>
              <span className="flex-1 text-body-lg leading-[1.1] font-medium tracking-[-0.04em]">{step.title}</span>
              <span
                className={`rounded-full bg-paper px-3 py-1 font-mono text-tag text-ink uppercase transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
              >
                {step.tag}
              </span>
            </span>
          )}
          body={(step) => (
            <p className="max-w-[690px] px-[30px] pb-[30px] text-body-sm font-light lg:pl-[86px]">{step.body}</p>
          )}
        />
      </Reveal>

      <Reveal className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-[600px] font-mono text-label leading-[1.7] font-extralight uppercase">{process.note}</p>
        <Button href={process.cta.href} variant="secondary">
          {process.cta.label}
        </Button>
      </Reveal>
    </div>
  );
}
