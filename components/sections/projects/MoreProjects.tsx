import { moreProjects, projectsPage } from "@/data/projects";
import { GiantTicker } from "../../ui/Ticker";
import { ProjectGrid } from "./ProjectGrid";

export function MoreProjects({ current }: { current?: string }) {
  return (
    <section className="rounded-b-2xl bg-paper pb-[120px] lg:pb-[180px]">
      <div className="pt-[120px] pb-[30px] lg:pt-[180px]">
        <GiantTicker title={projectsPage.moreTitle} />
      </div>
      <ProjectGrid items={moreProjects(current)} />
    </section>
  );
}
