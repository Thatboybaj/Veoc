import Link from "next/link";
import type { Project } from "@/data/projects";
import { TileArrow } from "./WorkTile";

/** Compact row of the anonymised engagement formats, below the mosaic. */
export function ProjectsList({ items }: { items: Project[] }) {
  return (
    <section className="bg-paper px-gutter pt-10 pb-[120px] lg:pt-[70px] lg:pb-[180px]">
      <div className="lg:flex lg:items-end lg:justify-between lg:gap-10">
        <h2 className="text-[clamp(1.75rem,1.4rem+1.4vw,2.5rem)] leading-[1.125] font-normal tracking-[-0.03em]">
          How engagements run
        </h2>
        <p className="mt-3 max-w-[420px] text-body text-ink/70 lg:mt-0">
          Five repeatable formats, described as method rather than client work.
        </p>
      </div>
      <ul className="mt-8 grid border-t border-ink/15 md:grid-cols-2 md:gap-x-10 lg:mt-10 lg:grid-cols-5 lg:gap-x-0">
        {items.map((project) => (
          <li
            key={project.slug}
            className="border-b border-ink/15 lg:border-b-0 lg:border-l lg:first:border-l-0 lg:[&:first-child>a]:pl-0"
          >
            <Link
              href={`/project/${project.slug}`}
              className="group flex items-center justify-between gap-4 py-5 lg:h-full lg:min-h-[184px] lg:flex-col lg:items-start lg:px-5 lg:py-6"
            >
              <span className="min-w-0">
                <span className="block case-label text-ink/65">{project.category}</span>
                <h3 className="mt-2 text-[1.125rem] leading-[1.2] font-medium tracking-[-0.01em] [text-wrap:pretty]">
                  {project.title}
                </h3>
              </span>
              <TileArrow className="size-9 bg-surface text-ink transition-colors duration-300 group-hover:bg-ink group-hover:text-paper motion-reduce:transition-none" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
