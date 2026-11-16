import type { Project } from "@/data/projects";
import { Reveal } from "../../ui/Reveal";

/** Two columns of body copy. */
export function ProjectApproach({ project }: { project: Project }) {
  return (
    <div className="grid w-full gap-[31px] px-2.5 lg:grid-cols-2 lg:gap-0 lg:px-[30px]">
      {project.approach.map((paragraph, i) => (
        <Reveal key={i} delay={i * 0.1} className="lg:pr-[60px]">
          <p className="max-w-[36em] text-body font-light">{paragraph}</p>
        </Reveal>
      ))}
    </div>
  );
}
