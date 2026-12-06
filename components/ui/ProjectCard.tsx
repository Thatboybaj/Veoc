import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { SHOT_QUALITY } from "@/lib/image";
import { MockupVideo } from "./MockupVideo";

/**
 * Work card. Desktop: white panel with a grey client-type label; on hover the project
 * image fades in and the label turns white. Touch layouts show the image
 * state permanently (as the reference does below 1200px).
 */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/project/${project.slug}`}
      aria-label={`${project.title}, ${project.category}`}
      data-cursor="View case"
      className="group relative block p-0 lg:p-4"
    >
      {/* Hairlines that run past the card to form the grid */}
      <span aria-hidden className="pointer-events-none absolute inset-x-0 top-4 hidden h-px bg-ink/5 lg:block" />
      <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-4 hidden h-px bg-ink/5 lg:block" />
      <span aria-hidden className="pointer-events-none absolute inset-y-0 left-4 hidden w-px bg-ink/5 lg:block" />
      <span aria-hidden className="pointer-events-none absolute inset-y-0 right-4 hidden w-px bg-ink/5 lg:block" />

      <div className="relative flex flex-col gap-px overflow-hidden rounded-2xl bg-ink/10 p-px lg:bg-ink/3">
        <div className="relative flex h-[302px] items-center justify-center overflow-hidden rounded-t-[19px] rounded-b-sm bg-paper">
          {project.mockup ? (
            <MockupVideo
              mockup={project.mockup}
              alt=""
              sizes="(min-width: 1200px) 30vw, 100vw"
              className="transition-[scale] duration-500 ease-out-soft motion-reduce:!scale-100 lg:group-hover:scale-105"
            />
          ) : (
            <Image
              src={project.image}
              alt=""
              fill
              sizes="(min-width: 1200px) 30vw, 100vw"
              quality={SHOT_QUALITY}
              className={`object-cover transition-[opacity,transform] duration-500 ease-out-soft ${
                project.coverShowsBrand
                  ? "object-top lg:group-hover:scale-105"
                  : "lg:scale-105 lg:opacity-0 lg:group-hover:scale-100 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100"
              }`}
            />
          )}
          <span className="absolute left-2.5 top-2.5 z-[2] rounded-full bg-paper px-4 py-2 case-label shadow-[0_0_0_1px_rgb(26_26_26/0.08)]">
            {project.category}
          </span>
          {!project.coverShowsBrand && (
            <span className="relative z-[1] flex h-[57px] max-w-[260px] items-center px-5 text-center font-mono text-label text-paper uppercase transition-colors duration-500 lg:text-ink/40 lg:group-hover:text-paper lg:group-focus-visible:text-paper">
              {project.client}
            </span>
          )}
        </div>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-t-sm rounded-b-[19px]">
          {project.stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse gap-1 rounded-sm bg-paper pt-3.5 pr-[11px] pb-[15px] pl-[15px]">
              <dt className="text-caption font-light text-ink/70">{s.label}</dt>
              <dd className="tabular font-mono text-body font-medium tracking-normal text-ink/70">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Link>
  );
}
