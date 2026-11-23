import Image from "next/image";
import type { Project } from "@/data/projects";
import { CaseRetrospective } from "./CaseRetrospective";
import { noOrphan } from "@/lib/text";

/** Shown for a case whose template data has not been written yet. */
export function CaseStub({ project }: { project: Project }) {
  const cover = project.cover ?? { src: project.image, alt: "" };
  return (
    <div className="bg-paper text-ink">
      <section className="flex flex-col gap-6 px-gutter pt-[140px] pb-10 lg:pt-[180px]">
        <p className="case-label text-ink/70">{project.category}</p>
        <h1 className="max-w-[900px] text-h1 font-medium max-md:text-[clamp(1.75rem,9vw,2.8125rem)]">{noOrphan(project.title)}</h1>
        <p className="max-w-[40em] text-body font-light text-ink/70">{project.summary}</p>
        <div className="relative aspect-[1800/1160] overflow-hidden rounded-2xl bg-surface">
          <Image src={cover.src} alt={cover.alt} fill priority sizes="100vw" className="object-cover" />
          <span className="absolute inset-0 flex items-center justify-center text-small text-ink/60">
            Case study in progress
          </span>
        </div>
      </section>
      <CaseRetrospective data={project.retrospective} tone="light" />
    </div>
  );
}
