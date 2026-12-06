"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRightIcon } from "@phosphor-icons/react";
import { clients } from "@/data/clients";
import { hero, workReel } from "@/data/home";
import { spring } from "@/lib/motion";
import { Button } from "../ui/Button";
import { ClientLogo } from "../ui/ClientLogo";
import { ProgressiveBlur } from "../ui/ProgressiveBlur";
import { Reveal } from "../ui/Reveal";
import { SplitWords } from "../ui/SplitWords";
import { Ticker } from "../ui/Ticker";
import { WorkReel } from "../ui/WorkReel";
import { WorkWall } from "../ui/WorkWall";

export function Hero() {
  return (
    <section className="bg-paper p-(--frame)">
      <div className="relative flex min-h-[947px] flex-col justify-between gap-[76px] overflow-hidden rounded-2xl bg-ink pt-[130px] pb-10 lg:h-[calc(100svh-24px)] lg:min-h-[760px] lg:pt-[190px] lg:pb-0">
        {/* Background art: settles from 110% scale on load */}
        <motion.div
          data-reveal
          aria-hidden
          className="absolute inset-0 z-[1]"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", bounce: 0.2, duration: 1, delay: 0.2 }}
        >
          <WorkWall images={hero.wall} />
          {/* Darker than the old render: the wall is busy, so the headline needs more contrast */}
          <div className="absolute inset-0 bg-linear-to-r from-ink/90 via-ink/60 to-ink/25 max-lg:bg-ink/65" />
          <div className="absolute inset-x-0 bottom-0 h-[46%] bg-linear-to-b from-ink/0 to-ink/60">
            <ProgressiveBlur to="bottom" className="absolute inset-0" />
          </div>
        </motion.div>

        <div className="relative z-[4] flex flex-col gap-10 px-5 lg:flex-row lg:items-start lg:justify-between lg:px-10">
          <div className="flex flex-col items-start gap-[26px]">
            <div className="flex flex-col gap-3.5">
              {/* Exactly two lines: one sentence per line. On phones the size
                  scales with the viewport so the longer line always fits. */}
              <h1 className="text-h1 font-medium text-paper max-md:text-[clamp(1.4375rem,9.2vw-0.37rem,2.8125rem)]">
                <SplitWords onLoad delay={0.4} text={hero.titleMuted} className="block text-paper/60" />{" "}
                <SplitWords onLoad delay={0.6} text={hero.title} className="block" />
              </h1>
              <Reveal onLoad delay={0.7}>
                <p className="max-w-[390px] text-body font-light text-paper/85">{hero.body}</p>
              </Reveal>
            </div>
            <Reveal onLoad delay={0.9}>
              <Button href={hero.cta.href} variant="light">{hero.cta.label}</Button>
            </Reveal>
          </div>

          {/* Product card slides in from the right */}
          <Reveal
            onLoad
            variant="slideLeft"
            delay={1.7}
            transition={spring.slow}
            className="w-full lg:mt-0.5 lg:w-[320px]"
          >
            <Link
              href={hero.product.href}
              className="group relative block overflow-hidden rounded-3xl bg-ink p-1.5 text-paper"
            >
              <Image
                aria-hidden
                src={hero.product.backdrop}
                alt=""
                fill
                sizes="(min-width: 1200px) 320px, 100vw"
                className="object-cover"
              />
              <div className="relative overflow-hidden rounded-[18px] bg-paper">
                <WorkReel
                  frames={workReel}
                  sizes="(min-width: 1200px) 320px, 100vw"
                  priority
                  className="h-[220px] w-full transition-transform duration-700 ease-out-soft group-hover:scale-105"
                />
              </div>
              <div className="relative flex items-center justify-between p-3.5">
                <div className="flex flex-col gap-[5px]">
                  <p className="text-body-sm leading-[1.4] tracking-normal">{hero.product.title}</p>
                  <p className="text-caption font-light text-paper/70">{hero.product.meta}</p>
                </div>
                <ArrowRightIcon
                  aria-hidden
                  size={26}
                  weight="light"
                  className="transition-transform duration-300 ease-out-soft group-hover:translate-x-1"
                />
              </div>
            </Link>
          </Reveal>
        </div>

        <Reveal onLoad delay={1.4} className="relative z-[3] flex flex-col gap-2.5 px-5 lg:px-10 lg:pb-[50px]">
          <p className="max-w-[300px] text-small leading-[1.4] text-paper">{hero.trust}</p>
          <Ticker speed={20} gap={10} fade={8} className="rounded-sm">
            {clients.map((client) => (
              <span
                key={client.slug}
                className="flex h-[57px] w-[170px] shrink-0 items-center justify-center rounded-sm border border-paper/20 bg-paper/10 px-6 backdrop-blur-sm"
              >
                <ClientLogo client={client} scale={0.9} />
              </span>
            ))}
          </Ticker>
        </Reveal>
      </div>
    </section>
  );
}
