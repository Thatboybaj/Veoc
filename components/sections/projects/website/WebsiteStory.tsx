import Image from "next/image";
import type { Project, WebsiteCase } from "@/data/projects";
import { Pic } from "../../../ui/Pic";
import { Reveal } from "../../../ui/Reveal";
import { noOrphan } from "@/lib/text";
import { SHOT_QUALITY } from "@/lib/image";

const eyebrow = "font-mono text-label font-light uppercase opacity-60";

/** About statement, brand and product tiles, then the problem and solution. */
export function WebsiteStory({ project, data }: { project: Project; data: WebsiteCase }) {
  return (
    <>
      <section className="grid gap-6 px-gutter py-[80px] lg:grid-cols-[1fr_2fr] lg:py-[120px]">
        <Reveal><h2 className={eyebrow}>{data.about.label}</h2></Reveal>
        <Reveal delay={0.1}><p className="max-w-[820px] text-h3 font-normal">{data.about.body}</p></Reveal>
      </section>

      <section className="grid gap-2.5 px-(--frame) pb-[80px] lg:grid-cols-2 lg:pb-[120px]">
        <Reveal className="flex aspect-[675/584] items-center justify-center rounded-2xl bg-(--case-tint)">
          <Image
            src={data.logo.src}
            alt={`${project.client} logo`}
            width={data.logo.width}
            height={data.logo.height}
            quality={SHOT_QUALITY}
            className="h-auto w-[52%] max-w-[420px] mix-blend-multiply"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <Pic
            src={data.showcase[1].src}
            alt={data.showcase[1].alt}
            sizes="(min-width: 1200px) 50vw, 100vw"
            quality={SHOT_QUALITY}
            imgClassName="object-top"
            className="aspect-[675/584] rounded-2xl bg-(--case-tint)"
          />
        </Reveal>
        <Reveal className="lg:col-span-2">
          <Pic
            src={data.showcase[0].src}
            alt={data.showcase[0].alt}
            sizes="100vw"
            quality={SHOT_QUALITY}
            fit="contain"
            className="aspect-[4/3] rounded-2xl bg-(--case-tint) lg:aspect-[2/1]"
          />
        </Reveal>
      </section>

      <section className="flex flex-col gap-8 px-gutter pb-[100px] lg:pb-[150px]">
        <Reveal><h2 className="text-h2 font-medium">{noOrphan(data.challenge.label)}</h2></Reveal>
        <div className="flex flex-col gap-2.5">
          {[
            { title: "Problem", body: data.challenge.problem, tone: "bg-surface" },
            { title: "Solution", body: data.challenge.solution, tone: "bg-(--case-tint)" },
          ].map((row, i) => (
            <Reveal key={row.title} delay={i * 0.1} className={`grid gap-3 rounded-2xl p-6 lg:grid-cols-[1fr_2fr] lg:p-8 ${row.tone}`}>
              <h3 className="text-h4 font-medium">{noOrphan(row.title)}</h3>
              <p className="max-w-[44em] text-body font-light">{row.body}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
