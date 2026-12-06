import type { CSSProperties } from "react";
import type { Project, WebsiteCase } from "@/data/projects";
import { readableOn } from "@/lib/contrast";
import { CaseMockup } from "../CaseMockup";
import { CaseProcess } from "../CaseProcess";
import { CaseRetrospective } from "../CaseRetrospective";
import { WebsiteHero } from "./WebsiteHero";
import { WebsiteShowcase } from "./WebsiteShowcase";
import { WebsiteStory } from "./WebsiteStory";
import { WebsiteSystem } from "./WebsiteSystem";

/**
 * Case study template for website projects. Add a `website` object to a project
 * in `data/cases/<slug>.ts` and its page uses this layout with the client's colors.
 */
export function WebsiteCaseStudy({ project, data }: { project: Project; data: WebsiteCase }) {
  const theme = {
    "--case": data.accent,
    "--case-tint": data.tint,
    "--case-deep": data.deep,
    "--case-on": `var(--color-${readableOn(data.accent)})`,
  } as CSSProperties;
  return (
    <div style={theme} className="bg-paper text-ink">
      <WebsiteHero project={project} data={data} />
      <CaseMockup project={project} />
      <WebsiteStory project={project} data={data} />
      <CaseProcess data={data.process} eyebrow={data.process.label} tone="light" />
      <WebsiteShowcase data={data} />
      <WebsiteSystem data={data} />
      <CaseRetrospective data={project.retrospective} tone="light" />
    </div>
  );
}
