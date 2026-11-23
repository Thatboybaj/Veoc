import type { Metadata } from "next";
import { ProjectsFaq } from "@/components/sections/projects/ProjectsFaq";
import { ServicesCapabilities } from "@/components/sections/services/ServicesCapabilities";
import { ServicesClients } from "@/components/sections/services/ServicesClients";
import { ServicesCta } from "@/components/sections/services/ServicesCta";
import { ServicesIntro } from "@/components/sections/services/ServicesIntro";
import { ServicesList } from "@/components/sections/services/ServicesList";
import { ServicesProcess } from "@/components/sections/services/ServicesProcess";
import { ServicesTeam } from "@/components/sections/services/ServicesTeam";
import { ServicesTools } from "@/components/sections/services/ServicesTools";
import { ServicesWhy } from "@/components/sections/services/ServicesWhy";
import { ServicesWork } from "@/components/sections/services/ServicesWork";
import { placeholderImage } from "@/data/cases/stub";
import { cases, getProject, type Project } from "@/data/projects";
import { servicePreviews, services, servicesPage, servicesWork } from "@/data/services";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: servicesPage.title,
  description: servicesPage.description,
  path: "/services",
});

export default function ServicesPage() {
  const previews = Object.fromEntries(
    Object.entries(servicePreviews).map(([service, slug]) => {
      const project = getProject(slug);
      return [service, project?.cover?.src ?? project?.image ?? placeholderImage];
    }),
  );
  const work = servicesWork.slugs.map(getProject).filter((p): p is Project => Boolean(p));
  const caseCount = cases.filter((c) => c.image !== placeholderImage).length;

  return (
    <>
      <ServicesIntro />
      <ServicesList items={services} previews={previews} />
      <ServicesCapabilities />
      <ServicesTeam caseCount={caseCount} />
      <ServicesTools items={services} />
      <ServicesProcess />
      <ServicesClients />
      <ServicesWork items={work} />
      <ServicesWhy />
      <ProjectsFaq last={false} />
      <ServicesCta />
    </>
  );
}
