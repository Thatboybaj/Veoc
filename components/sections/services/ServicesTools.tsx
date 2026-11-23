"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useRef, useState, type KeyboardEvent } from "react";
import { publicToolGroups, servicesPage, type Service } from "@/data/services";
import { media } from "@/data/site";

/*
 * Without JS the tabs and phrase disappear and all four grids stack under their own label.
 * Inactive panels use the `hidden` class, not the attribute: Tailwind's preflight makes
 * [hidden] a layered !important rule, which this unlayered override could not beat.
 */
const noJsCss =
  "[data-tools-tabs],[data-tools-phrase]{display:none!important}" +
  "[data-tools-panel],[data-tools-name]{display:block!important}" +
  "[data-tools-panel]+[data-tools-panel]{margin-top:48px}";

/** "Tools we use for [service]": measured against the reference at 1440 and 390. */
export function ServicesTools({ items }: { items: Service[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  /* Remounts the visible grid on each change so its entrance replays. */
  const [revision, setRevision] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = items[activeIndex];

  const select = (index: number) => {
    if (index === activeIndex) return;
    setActiveIndex(index);
    setRevision((value) => value + 1);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = items.length - 1;
    const targets: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowDown: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    const next = targets[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section aria-labelledby="tools-heading" className="bg-paper px-gutter pb-[90px] lg:pb-[140px]">
      <noscript>
        <style>{noJsCss}</style>
      </noscript>

      <div className="flex flex-col lg:grid lg:grid-cols-[minmax(0,789fr)_minmax(0,571fr)]">
        <div className="contents lg:block lg:max-w-[560px]">
          <p className="order-1 text-body font-medium text-ink/60 lg:text-body-lg lg:leading-[1.05]">
            {servicesPage.toolsLabel}
          </p>
          <p className="order-3 mt-10 text-body-lg leading-[1.335] text-ink/75 lg:mt-[67px] lg:text-body lg:leading-[1.335]">
            {servicesPage.toolsBody}
          </p>
          <div
            data-tools-tabs
            role="tablist"
            aria-label={servicesPage.toolsTabsLabel}
            className="order-4 mt-6 flex flex-wrap gap-2"
          >
            {items.map((service, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={service.slug}
                  ref={(node) => {
                    tabRefs.current[index] = node;
                  }}
                  id={`tools-tab-${service.slug}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`tools-panel-${service.slug}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => select(index)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                  className={`h-11 cursor-pointer rounded-[50px] px-[18px] text-small font-medium transition-colors duration-200 ease-in-out ${
                    selected ? "bg-ink text-paper" : "bg-surface text-ink/80 hover:bg-surface-strong"
                  }`}
                >
                  {service.tab}
                </button>
              );
            })}
          </div>
        </div>

        <h2
          id="tools-heading"
          className="order-2 mt-[50px] text-[clamp(2rem,1.35rem+2.667vw,3.75rem)] leading-[1.1145] font-normal tracking-[-0.02em] text-ink/55 lg:mt-0"
        >
          {servicesPage.toolsLead}{" "}
          <span className="relative inline-block h-[26px] w-[54px] overflow-hidden rounded-full align-[-0.06em] lg:h-[48px] lg:w-[102px]">
            <Image src={media("veoc-hero-card.jpg")} alt="" fill sizes="(min-width: 1200px) 102px, 54px" className="object-cover" />
          </span>{" "}
          {servicesPage.toolsJoin}{" "}
          <motion.span
            key={active.slug}
            data-tools-phrase
            className="block text-ink"
            initial={{ opacity: 0.25 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            {active.phrase}
          </motion.span>
        </h2>
      </div>

      <div aria-hidden className="mt-[50px] h-[15px] border-x border-t border-ink/20" />

      {items.map((service, index) => {
        const selected = index === activeIndex;
        return (
          <div
            key={service.slug}
            data-tools-panel
            id={`tools-panel-${service.slug}`}
            role="tabpanel"
            aria-labelledby={`tools-tab-${service.slug}`}
            tabIndex={selected ? 0 : -1}
            className={selected ? undefined : "hidden"}
          >
            <p data-tools-name className="hidden pt-6 text-h4 font-medium text-ink">
              {service.name}
            </p>
            <ul key={selected ? revision : "idle"} className="grid grid-cols-2 gap-x-[44px] lg:grid-cols-4 lg:gap-x-[90px]">
              {publicToolGroups(service).map((group, groupIndex) => (
                <motion.li
                  key={group.title}
                  data-reveal
                  className="flex min-w-0"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.25, ease: "easeInOut", delay: groupIndex * 0.15 }}
                >
                  <div className="w-full border-b border-ink/20 pt-[30px] pb-[25px] lg:pt-[45px] lg:pb-[35px]">
                    <div className="flex min-h-[31px] items-start lg:min-h-[46px]">
                      <span className="tabular shrink-0 text-[0.75rem] leading-[1.1] font-bold text-ink/60 lg:text-body lg:leading-[1.1]">
                        {String(groupIndex + 1).padStart(2, "0")}
                      </span>
                      <h3 className="min-w-0 pl-[18px] text-[0.875rem] leading-[1.1] font-semibold tracking-normal text-ink lg:pl-10 lg:text-[1.3125rem] lg:leading-[1.1]">
                        {group.title}
                      </h3>
                    </div>
                    <ul className="mt-5 flex flex-wrap gap-[5px] lg:mt-[50px] lg:gap-2.5">
                      {group.tools.map((tool) => (
                        <li
                          key={tool.name}
                          className="rounded-[50px] bg-surface px-[7.5px] py-[3.5px] text-[0.75rem] leading-[1.1] text-ink/80 lg:px-[15px] lg:py-1.5 lg:text-[1.125rem] lg:leading-[1.1]"
                        >
                          {tool.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        );
      })}
    </section>
  );
}
