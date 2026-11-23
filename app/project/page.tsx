import type { Metadata } from "next";
import { ProjectsFaq } from "@/components/sections/projects/ProjectsFaq";
import { ProjectsList } from "@/components/sections/projects/ProjectsList";
import { WorksIntro } from "@/components/sections/projects/WorksIntro";
import { WorksMosaic } from "@/components/sections/projects/WorksMosaic";
import { cases, playbooks, projectsPage } from "@/data/projects";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: projectsPage.title,
  description: projectsPage.description,
  path: "/project",
});

export default function ProjectsPage() {
  return (
    <>
      <WorksIntro />
      <WorksMosaic items={cases} />
      <ProjectsList items={playbooks} />
      <ProjectsFaq />
    </>
  );
}
