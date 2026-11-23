import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MobileCaseStudy } from "@/components/sections/projects/mobile/MobileCaseStudy";
import { WebsiteCaseStudy } from "@/components/sections/projects/website/WebsiteCaseStudy";
import { CaseStub } from "@/components/sections/projects/CaseStub";
import { ProductCaseStudy } from "@/components/sections/projects/product/ProductCaseStudy";
import { MoreProjects } from "@/components/sections/projects/MoreProjects";
import { ProjectApproach } from "@/components/sections/projects/ProjectApproach";
import { ProjectGallery } from "@/components/sections/projects/ProjectGallery";
import { ProjectHero } from "@/components/sections/projects/ProjectHero";
import { ProjectHighlights } from "@/components/sections/projects/ProjectHighlights";
import { ProjectMetrics } from "@/components/sections/projects/ProjectMetrics";
import { ProjectOutcome } from "@/components/sections/projects/ProjectOutcome";
import { ProjectQuote } from "@/components/sections/projects/ProjectQuote";
import { JsonLd } from "@/components/ui/JsonLd";
import { getProject, projects, type Project } from "@/data/projects";
import { pageMeta, projectLd, projectSeoTitle } from "@/lib/seo";

// The whole page is derived from the slug and every slug is prerendered below, so there is
// no slug-independent shell to show first: let navigation wait for the page (keeps real 404s).
export const instant = false;

const isUnfinished = (p: Project) => p.kind !== "playbook" && !p.mobile && !p.website && !p.product;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/project/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    ...pageMeta({
      title: projectSeoTitle(project),
      description: project.summary,
      path: `/project/${project.slug}`,
      image: project.image,
    }),
    // A case with no template data yet is a placeholder: keep it out of search.
    ...(isUnfinished(project) && { robots: { index: false } }),
  };
}

export default async function ProjectPage({ params }: PageProps<"/project/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  if (project.mobile) {
    return (
      <>
        <JsonLd data={projectLd(project)} />
        <MobileCaseStudy project={project} data={project.mobile} />
        <MoreProjects current={project.slug} />
      </>
    );
  }

  if (project.website) {
    return (
      <>
        <JsonLd data={projectLd(project)} />
        <WebsiteCaseStudy project={project} data={project.website} />
        <MoreProjects current={project.slug} />
      </>
    );
  }

  if (project.product) {
    return (
      <>
        <JsonLd data={projectLd(project)} />
        <ProductCaseStudy project={project} data={project.product} />
        <MoreProjects current={project.slug} />
      </>
    );
  }

  if (isUnfinished(project)) {
    return (
      <>
        <CaseStub project={project} />
        <MoreProjects current={project.slug} />
      </>
    );
  }

  return (
    <>
      <JsonLd data={projectLd(project)} />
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
      <MoreProjects current={project.slug} />
    </>
  );
}
