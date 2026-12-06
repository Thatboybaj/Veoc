import Image from "next/image";
import { SHOT_QUALITY } from "@/lib/image";
import type { ProductCase, Project } from "@/data/projects";
import { Reveal } from "../../../ui/Reveal";
import { CaseLabel } from "../mobile/CaseLabel";
import { noOrphan } from "@/lib/text";

/** About statement, file-derived counts, then the product's modules as a numbered index. */
export function ProductOverview({ project, data, modulesIndex }: { project: Project; data: ProductCase; modulesIndex: number }) {
  const { about, facts, modules, logo } = data;
  return (
    <>
      <section className="grid gap-6 px-gutter py-[80px] lg:grid-cols-[1fr_2fr] lg:py-[120px]">
        <Reveal className="flex flex-col items-start gap-6">
          <h2 className="font-mono text-label font-light uppercase opacity-70">{about.label}</h2>
          {logo && (
            <Image
              src={logo.src}
              alt={`${project.client} logo`}
              width={logo.width}
              height={logo.height}
              quality={SHOT_QUALITY}
              className="h-auto max-h-10 w-auto max-w-[160px]"
            />
          )}
        </Reveal>
        <div className="flex flex-col gap-10">
          <Reveal delay={0.1}>
            <p className="max-w-[820px] text-h3 font-normal">{about.body}</p>
          </Reveal>
          {facts.length > 0 && (
            <Reveal delay={0.2}>
              <dl className="grid grid-cols-2 gap-2.5 md:grid-cols-4">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex min-h-[132px] min-w-0 flex-col justify-between gap-4 rounded-2xl bg-(--case-tint) p-4 lg:p-5">
                    <dd className="tabular font-display text-h2 font-medium">{fact.value}</dd>
                    <dt className="text-small text-ink/75">{fact.label}</dt>
                  </div>
                ))}
              </dl>
            </Reveal>
          )}
        </div>
      </section>

      {modules.items.length > 0 && (
        <section className="flex flex-col gap-10 px-gutter pb-[100px] lg:pb-[150px]">
          <CaseLabel index={modulesIndex}>{modules.label}</CaseLabel>
          <Reveal className="grid gap-5 lg:grid-cols-2 lg:gap-10">
            <h2 className="max-w-[640px] text-h2 font-medium">{noOrphan(modules.title)}</h2>
            {modules.body && <p className="max-w-[36em] self-end text-body font-light text-ink/75">{modules.body}</p>}
          </Reveal>
          <ol className="grid border-t border-ink/15 md:grid-cols-2 md:gap-x-10 lg:grid-cols-3">
            {modules.items.map((item, i) => (
              <Reveal as="li" key={item.name} delay={(i % 3) * 0.06} className="flex flex-col gap-2 border-b border-ink/15 py-6 lg:py-7">
                <span aria-hidden className="tabular font-mono text-label text-ink/65">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-h4 font-medium">{item.name}</h3>
                <p className="text-small text-ink/75">{item.body}</p>
              </Reveal>
            ))}
          </ol>
        </section>
      )}
    </>
  );
}
