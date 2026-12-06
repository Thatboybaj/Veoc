import Image from "next/image";
import Link from "next/link";
import type { Project, WebsiteCase } from "@/data/projects";
import { BrowserFrame } from "../../../ui/BrowserFrame";
import { Reveal } from "../../../ui/Reveal";
import { noOrphan } from "@/lib/text";
import { SHOT_QUALITY } from "@/lib/image";

/** Dark hero: breadcrumb, title, service chip and a browser preview, then the project facts. */
export function WebsiteHero({ project, data }: { project: Project; data: WebsiteCase }) {
  return (
    <section className="bg-paper px-(--frame) pt-[84px] pb-(--frame) lg:pt-[102px]">
      <div className="relative overflow-hidden rounded-2xl bg-(--case-deep) px-5 pt-10 text-paper lg:px-10 lg:pt-14">
        <div aria-hidden className="absolute -right-[10%] -bottom-[40%] size-[70%] rounded-full bg-(--case) opacity-50 blur-[120px]" />
        <div className="relative flex flex-col items-center gap-5 text-center">
          <Reveal onLoad>
            <nav aria-label="Breadcrumb" className="font-mono text-tag text-paper/70 uppercase">
              <Link href="/" className="hover:text-paper">Home</Link> / <Link href="/project" className="hover:text-paper">Work</Link> / {project.client}
            </nav>
          </Reveal>
          <Reveal onLoad delay={0.1}>
            <h1 className="max-w-[860px] text-h1 font-medium max-md:text-[clamp(1.75rem,9vw,2.8125rem)]">{noOrphan(project.title)}</h1>
          </Reveal>
          <Reveal onLoad delay={0.2}>
            <span className="rounded-full bg-paper/12 px-4 py-1.5 case-label">{project.category}</span>
          </Reveal>
        </div>
        <div className="relative mt-10 grid items-end gap-8 lg:mt-12 lg:grid-cols-[280px_1fr] lg:gap-12">
          <Reveal onLoad delay={0.4} className="pb-0 lg:pb-12">
            <p className="max-w-[320px] text-h4 font-medium">{data.tagline}</p>
          </Reveal>
          <Reveal onLoad variant="slideLeft" delay={0.3} className="-mb-6 lg:-mb-10">
            {data.url ? (
              <BrowserFrame
                src={data.heroImage.src}
                alt={data.heroImage.alt}
                url={data.url.replace(/^https:\/\//, "").replace(/\/$/, "")}
                sizes="(min-width: 1200px) calc(100vw - 440px), 100vw"
                priority
              />
            ) : (
              <Image
                src={data.heroImage.src}
                alt={data.heroImage.alt}
                width={1800}
                height={1350}
                sizes="(min-width: 1200px) calc(100vw - 440px), 100vw"
                quality={SHOT_QUALITY}
                priority
                className="h-auto w-full rounded-t-xl"
              />
            )}
          </Reveal>
        </div>
      </div>

      <Reveal onLoad delay={0.5}>
        <dl className="mt-2.5 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-ink/8 lg:grid-cols-4">
          {project.meta.map((item) => (
            <div key={item.label} className="flex flex-col gap-2 bg-surface p-5">
              <dt className="font-mono text-tag text-ink/70 uppercase">{item.label}</dt>
              <dd className="text-body-sm font-medium">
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
    </section>
  );
}
