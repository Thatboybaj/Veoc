import Image from "next/image";
import { QuotesIcon, RocketLaunchIcon, TrendUpIcon } from "@phosphor-icons/react/dist/ssr";
import { intro } from "@/data/home";
import { Counter } from "../ui/Counter";
import { Reveal } from "../ui/Reveal";
import { ScrollText } from "../ui/ScrollText";
import { LogoMark } from "../ui/LogoMark";
import { NewsTicker } from "../ui/Ticker";

const stat = "font-[Inter,var(--font-sans)] text-[2.6875rem] leading-none tracking-[-2px] [font-variation-settings:'opsz'_14]";

export function Intro() {
  return (
    <section className="bg-paper px-(--frame)">
      <div className="flex flex-col gap-[120px] overflow-hidden rounded-2xl bg-surface px-5 pt-[152px] pb-[42px] lg:gap-[200px] lg:px-10 lg:pt-[212px]">
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-[30px]">
            <ScrollText
              as="h2"
              text={intro.statement}
              litUntil={intro.litUntil}
              className="max-w-[1042px] text-lead font-medium"
            />
            <p className="max-w-[600px] text-body font-light">{intro.body}</p>
          </div>

          <div className="flex flex-col gap-2.5 lg:h-[315px] lg:flex-row">
            {/* Revenue */}
            <Reveal className="flex h-[315px] flex-col justify-between rounded-4xl bg-ink p-6 text-paper lg:h-auto lg:flex-1">
              <div className="flex flex-col items-start gap-3.5">
                <span className="flex size-[60px] items-center justify-center rounded-xl bg-paper text-ink">
                  <TrendUpIcon aria-hidden size={30} />
                </span>
                <Counter {...intro.revenue} className={stat} />
              </div>
              <p className="text-small leading-[1.4]">{intro.revenue.caption}</p>
            </Reveal>

            {/* Agents + speed */}
            <Reveal delay={0.1} className="flex flex-col gap-2.5 lg:w-[291px]">
              <div className="flex h-[210px] flex-col items-center justify-center gap-[22px] rounded-4xl border border-dashed border-ink/30 p-6">
                <ul className="flex pl-3" aria-hidden>
                  {intro.agents.avatars.map((src) => (
                    <li key={src} className="-ml-3 size-[52px] overflow-hidden rounded-full ring-[5px] ring-paper">
                      <Image src={src} alt="" width={52} height={52} className="size-full object-cover" />
                    </li>
                  ))}
                </ul>
                <p className="text-small leading-[1.4] text-ink/80">
                  <strong className="tabular font-bold">{intro.agents.count}</strong> {intro.agents.label}
                </p>
              </div>
              <div className="flex h-[95px] items-center justify-center gap-[26px] rounded-4xl bg-ink/6 px-[27px]">
                <Counter value={intro.speed.value} suffix={intro.speed.suffix} className={`${stat} text-ink-soft`} />
                <p className="text-small leading-[1.4] text-ink/60">{intro.speed.caption}</p>
              </div>
            </Reveal>

            {/* Inference dial */}
            <Reveal delay={0.2} className="flex h-[315px] flex-col rounded-4xl bg-ink/6 p-6 lg:h-auto lg:flex-1">
              <div className="relative flex flex-1 items-center justify-center">
                <svg aria-hidden viewBox="0 0 200 200" className="size-[150px] text-ink">
                  <g data-loop style={{ transformOrigin: "100px 100px", animation: "orbit 30s linear infinite" }}>
                    {Array.from({ length: 36 }, (_, i) => (
                      <line
                        key={i}
                        x1="100"
                        y1={i % 3 === 0 ? 4 : 14}
                        x2="100"
                        y2="38"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        opacity={i < 32 ? 1 : 0.25}
                        transform={`rotate(${i * 10} 100 100)`}
                      />
                    ))}
                  </g>
                </svg>
                <span className="absolute flex size-[60px] items-center justify-center rounded-full bg-ink text-paper">
                  <RocketLaunchIcon aria-hidden size={24} weight="light" />
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-[1.25rem] leading-[1.4] tracking-[-0.02em] text-ink/80">{intro.inference.title}</h3>
                <p className="text-small leading-[1.4] text-ink/60">{intro.inference.caption}</p>
              </div>
            </Reveal>

            {/* Quote */}
            <Reveal delay={0.3} className="flex h-[315px] flex-col justify-between rounded-4xl bg-paper p-6 lg:h-auto lg:flex-1">
              <div className="flex items-center justify-between">
                <QuotesIcon aria-hidden size={40} weight="fill" />
                <LogoMark className="h-[38px] w-auto" />
              </div>
              <figure className="flex flex-col gap-5">
                <blockquote className="text-body-lg text-ink/80">{intro.quote.text}</blockquote>
                <figcaption className="flex items-center gap-2.5 text-small leading-[1.4] text-ink/60">
                  <span aria-hidden className="size-1 rounded-full bg-current" />
                  {intro.quote.author}
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>

        <NewsTicker />
      </div>
    </section>
  );
}
