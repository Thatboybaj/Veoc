import type { Project } from "@/data/projects";
import { Reveal } from "../../ui/Reveal";

/** Large closing statement and the final paragraph. */
export function ProjectOutcome({ project }: { project: Project }) {
  return (
    <div className="flex w-full flex-col gap-10 px-2.5 lg:px-[30px]">
      <Reveal>
        <h2 className="text-h2 font-medium text-pretty">{project.outcome.statement}</h2>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="max-w-[36em] text-body font-light">{project.outcome.body}</p>
      </Reveal>
    </div>
  );
}
