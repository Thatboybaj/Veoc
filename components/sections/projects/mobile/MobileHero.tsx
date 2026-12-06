import Image from "next/image";
import { SHOT_QUALITY } from "@/lib/image";
import type { MobileCase, Project } from "@/data/projects";
import { PhoneFrame } from "../../../ui/PhoneFrame";
import { Reveal } from "../../../ui/Reveal";
import { noOrphan } from "@/lib/text";

const tilt = [
  "-rotate-[10deg] translate-y-[12%] translate-x-[14%]",
  "z-[2] -translate-y-[2%] scale-105",
  "rotate-[10deg] translate-y-[12%] -translate-x-[14%]",
];

export function MobileHero({ project, data }: { project: Project; data: MobileCase }) {
  return (
    <section className="bg-paper px-(--frame) pt-[84px] pb-(--frame) lg:pt-[102px]">
      <div className="relative flex min-h-[820px] flex-col justify-between gap-10 overflow-hidden rounded-2xl bg-(--case) text-(--case-on) lg:min-h-[780px] lg:flex-row lg:items-stretch">
        <div className="relative z-[3] flex flex-col justify-between gap-12 p-5 pt-8 lg:w-[46%] lg:p-10">
          <Reveal onLoad>
            <Image src={data.logo} alt={`${project.client} logo`} width={320} height={213} quality={SHOT_QUALITY} className="h-14 w-auto" />
          </Reveal>
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-3.5">
              <Reveal onLoad delay={0.2}>
                <p className="case-label">{project.category}</p>
              </Reveal>
              <Reveal onLoad delay={0.3}>
                <h1 className="max-w-[560px] text-h1 font-medium max-md:text-[clamp(1.75rem,9vw,2.8125rem)]">{noOrphan(project.title)}</h1>
              </Reveal>
              <Reveal onLoad delay={0.4}>
                <p className="max-w-[460px] text-body">{project.summary}</p>
              </Reveal>
            </div>
            <Reveal onLoad delay={0.5}>
              <dl className="grid max-w-[520px] grid-cols-2 gap-x-6 gap-y-4 border-t border-current/25 pt-5">
                {project.meta.map((item) => (
                  <div key={item.label} className="flex flex-col gap-1">
                    <dt className="font-mono text-tag uppercase">{item.label}</dt>
                    <dd className="text-small leading-[1.4] font-medium">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

        <Reveal
          onLoad
          variant="slideLeft"
          delay={0.3}
          className="relative -mb-[70px] flex items-start justify-center px-3 lg:mb-0 lg:flex-1 lg:items-center lg:pr-6"
        >
          {data.heroScreens.map((s, i) => (
            <PhoneFrame
              key={s.src}
              src={s.src}
              alt={s.alt}
              priority
              sizes="(min-width: 1200px) 280px, 40vw"
              className={`w-[42%] max-w-[300px] shrink-0 ${tilt[i]}`}
            />
          ))}
        </Reveal>
      </div>
    </section>
  );
}
