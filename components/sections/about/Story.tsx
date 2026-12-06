import { story } from "@/data/about";
import { Button } from "../../ui/Button";
import { Counter } from "../../ui/Counter";
import { LogoMark } from "../../ui/LogoMark";
import { Pic } from "../../ui/Pic";
import { Reveal } from "../../ui/Reveal";
import { SectionLabel } from "../../ui/SectionLabel";

/** Light sheet: team photo, origin story and headline numbers. */
export function Story() {
  return (
    <div className="rounded-b-2xl bg-paper p-(--frame)">
      <div className="flex flex-col gap-[60px] rounded-2xl bg-surface p-2.5 pb-[100px] lg:gap-[180px] lg:p-3 lg:pb-[180px]">
        <Reveal onLoad delay={0.4} className="relative">
          <Pic
            src={story.image.src}
            alt={story.image.alt}
            priority
            original
            sizes="(min-width: 1200px) calc(100vw - 48px), calc(100vw - 44px)"
            className="aspect-[2.2588] min-h-[240px] w-full rounded-[13px]"
          />
          <LogoMark className="absolute top-5 right-5 h-5 w-auto text-paper/70" />
        </Reveal>

        <div className="flex flex-col gap-[50px] px-2.5 lg:gap-[100px] lg:px-7">
          <div className="flex flex-col gap-[50px] lg:flex-row lg:gap-0">
            <div className="flex flex-col gap-[30px] lg:w-1/2 lg:gap-[50px] lg:pr-[70px]">
              <Reveal>
                <SectionLabel>{story.label}</SectionLabel>
              </Reveal>
              <Reveal delay={0.1} className="flex flex-col items-start gap-10">
                <h2 className="max-w-[600px] text-h2 font-medium text-wrap">{story.title}</h2>
                <Button href={story.cta.href}>{story.cta.label}</Button>
              </Reveal>
            </div>
            <Reveal delay={0.2} className="flex flex-col gap-5 lg:w-1/2">
              {story.paragraphs.map((paragraph) => (
                <p key={paragraph} className="max-w-[550px] text-body font-light">
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </div>

          <dl className="grid gap-10 lg:grid-cols-4 lg:gap-2.5">
            {story.stats.map((stat, i) => (
              <Reveal key={stat.caption} delay={i * 0.1} className="flex flex-col-reverse justify-end gap-5 pr-[60px]">
                <dt className="text-small font-light">{stat.caption}</dt>
                <dd>
                  <Counter
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                    className="block font-mono text-[2rem] leading-none tracking-[-2px]"
                  />
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
