import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MoreProjects } from "@/components/sections/projects/MoreProjects";
import { ProjectApproach } from "@/components/sections/projects/ProjectApproach";
import { ProjectGallery } from "@/components/sections/projects/ProjectGallery";
import { ProjectHero } from "@/components/sections/projects/ProjectHero";
import { ProjectHighlights } from "@/components/sections/projects/ProjectHighlights";
import { ProjectMetrics } from "@/components/sections/projects/ProjectMetrics";
import { ProjectOutcome } from "@/components/sections/projects/ProjectOutcome";
import { ProjectQuote } from "@/components/sections/projects/ProjectQuote";
import { getProject, projects } from "@/data/projects";

// The whole page is derived from the slug and every slug is prerendered below, so there is
// no slug-independent shell to show first: let navigation wait for the page (keeps real 404s).
export const instant = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/project/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary, images: [project.image] },
  };
}

export default async function ProjectPage({ params }: PageProps<"/project/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <>
      <ProjectHero project={project} />
      <section className="flex flex-col gap-[60px] bg-paper px-gutter pt-10 lg:gap-[70px] lg:pt-[70px]">
        <ProjectMetrics project={project} />
        <ProjectQuote project={project} />
        <ProjectGallery images={project.gallery} layout="stack" />
        <ProjectApproach project={project} />
        <ProjectGallery images={[project.feature]} layout="wide" />
        <div className="flex flex-col gap-10 lg:gap-[60px]">
          <ProjectHighlights project={project} />
          <ProjectOutcome project={project} />
        </div>
        <ProjectGallery images={project.closing} layout="pair" />
      </section>
      <MoreProjects />
    </>
  );
}
