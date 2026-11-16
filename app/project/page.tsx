import type { Metadata } from "next";
import { ProjectsFaq } from "@/components/sections/projects/ProjectsFaq";
import { ProjectsHero } from "@/components/sections/projects/ProjectsHero";
import { ProjectsList } from "@/components/sections/projects/ProjectsList";
import { projectsPage } from "@/data/projects";

export const metadata: Metadata = {
  title: projectsPage.title,
  description: projectsPage.description,
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHero />
      <ProjectsList />
      <ProjectsFaq />
    </>
  );
}
