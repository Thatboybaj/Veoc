import type { Project } from "@/data/projects";
import { ProjectCard } from "../../ui/ProjectCard";
import { Reveal } from "../../ui/Reveal";

/** Three-up grid of work cards; the hairlines of neighbouring cards join into a grid. */
export function ProjectGrid({ items }: { items: Project[] }) {
  return (
    <ul className="grid gap-5 px-5 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-0 lg:px-10">
      {items.map((project, i) => (
        <Reveal as="li" key={project.slug} delay={(i % 3) * 0.1}>
          <ProjectCard project={project} />
        </Reveal>
      ))}
    </ul>
  );
}
