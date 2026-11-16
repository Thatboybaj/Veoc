import { projects } from "@/data/projects";
import { ProjectGrid } from "./ProjectGrid";

export function ProjectsList() {
  return (
    <section className="bg-paper pt-2 pb-[120px] lg:pt-0 lg:pb-[180px]">
      <ProjectGrid items={projects} />
    </section>
  );
}
