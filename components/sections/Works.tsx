import { featuredProjects, projectsPage } from "@/data/projects";
import { ProjectCard } from "../ui/ProjectCard";
import { Reveal } from "../ui/Reveal";
import { GiantTicker } from "../ui/Ticker";

export function Works() {
  return (
    <div className="relative z-[2] rounded-b-2xl bg-paper pb-[120px] lg:pb-[180px]">
      <div className="pt-[120px] pb-[30px] lg:pt-[180px]">
        <GiantTicker title={projectsPage.title} />
      </div>
      <ul className="grid gap-5 px-5 lg:grid-cols-3 lg:gap-x-5 lg:gap-y-0 lg:px-10">
        {featuredProjects.map((project, i) => (
          <Reveal as="li" key={project.slug} delay={(i % 3) * 0.1}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
