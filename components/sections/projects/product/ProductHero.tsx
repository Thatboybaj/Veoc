import type { CSSProperties } from "react";
import Link from "next/link";
import type { ProductCase, Project } from "@/data/projects";
import { DesktopFrame } from "../../../ui/DesktopFrame";
import { Reveal } from "../../../ui/Reveal";
import { noOrphan } from "@/lib/text";

/** Deep client-colored hero with the product window rising out of it, then the project facts. */
export function ProductHero({ project, data }: { project: Project; data: ProductCase }) {
  return (
    <section className="bg-paper px-(--frame) pt-[84px] pb-(--frame) lg:pt-[102px]">
      <div className="relative overflow-hidden rounded-2xl bg-(--case-deep) px-5 pt-10 text-paper lg:px-10 lg:pt-14">
        <div
          aria-hidden
          className="absolute -top-[20%] -right-[10%] size-[60%] rounded-full bg-[color-mix(in_srgb,var(--case)_70%,white)] opacity-25 blur-[120px]"
        />
        <div className="relative flex flex-col gap-6">
          <Reveal onLoad>
            <nav aria-label="Breadcrumb" className="font-mono text-tag text-paper/75 uppercase">
              <Link href="/" className="hover:text-paper">Home</Link> / <Link href="/project" className="hover:text-paper">Work</Link> / {project.client}
            </nav>
          </Reveal>
          <div className="grid gap-5 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:items-end lg:gap-10">
            <Reveal onLoad delay={0.1}>
              <h1 className="max-w-[900px] text-h1 font-medium max-md:text-[clamp(1.75rem,9vw,2.8125rem)]">{noOrphan(project.title)}</h1>
            </Reveal>
            <Reveal onLoad delay={0.2} className="flex flex-col items-start gap-4">
              <span className="rounded-full bg-paper/12 px-4 py-1.5 case-label">{project.category}</span>
              <p className="text-body font-light text-paper/85">{data.tagline}</p>
            </Reveal>
          </div>
        </div>
        <Reveal onLoad variant="slideLeft" delay={0.3} className="relative mx-auto mt-10 -mb-6 max-w-[1160px] lg:mt-14 lg:-mb-14">
          <DesktopFrame src={data.hero.src} alt={data.hero.alt} sizes="(min-width: 1240px) 1160px, 94vw" priority />
        </Reveal>
      </div>

      {project.meta.length > 0 && (
        <Reveal onLoad delay={0.5}>
          <dl
            style={{ "--meta": project.meta.length } as CSSProperties}
            className="mt-2.5 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-ink/8 lg:grid-cols-[repeat(var(--meta),minmax(0,1fr))]"
          >
            {project.meta.map((item, i) => (
              <div
                key={item.label}
                className={`flex min-w-0 flex-col gap-2 bg-surface p-5 ${
                  project.meta.length % 2 === 1 && i === project.meta.length - 1 ? "col-span-2 lg:col-span-1" : ""
                }`}
              >
                <dt className="font-mono text-tag text-ink/70 uppercase">{item.label}</dt>
                <dd className="text-body-sm font-medium break-words">
                  {item.href ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:opacity-70">
                      {item.value}
                    </a>
                  ) : (
                    item.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      )}
    </section>
  );
}
