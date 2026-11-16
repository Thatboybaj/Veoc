"use client";

import { PlusIcon } from "@phosphor-icons/react";
import { faq } from "@/data/home";
import { Accordion } from "../ui/Accordion";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { SectionLabel } from "../ui/SectionLabel";

export function Faq() {
  return (
    <div className="flex flex-col gap-[60px] pt-[120px] lg:flex-row lg:gap-0 lg:pt-[180px]">
      <div className="flex flex-col justify-between gap-10 lg:min-h-[576px] lg:w-1/2 lg:pr-[70px]">
        <Reveal className="flex max-w-[500px] flex-col gap-[50px]">
          <SectionLabel>{faq.label}</SectionLabel>
          <p className="text-body font-light">{faq.body}</p>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col items-start gap-10">
          <h2 className="max-w-[598px] text-h2 font-medium">{faq.title}</h2>
          <Button href={faq.cta.href}>{faq.cta.label}</Button>
        </Reveal>
      </div>
      <Reveal delay={0.2} className="lg:w-1/2">
        <Accordion
          items={faq.items}
          className="flex flex-col gap-1.5"
          itemClassName={() => "bg-ink text-paper"}
          header={(item, _i, open) => (
            <span className="flex items-center gap-2.5 p-5">
              <span className="flex-1 text-h4 font-medium opacity-90">{item.q}</span>
              <PlusIcon
                aria-hidden
                size={16}
                className={`shrink-0 transition-transform duration-300 ease-out-soft ${open ? "rotate-45" : ""}`}
              />
            </span>
          )}
          body={(item) => <p className="px-5 pb-5 text-body font-light text-paper/80">{item.a}</p>}
        />
      </Reveal>
    </div>
  );
}
