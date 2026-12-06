import type { CSSProperties } from "react";
import type { Project, MobileCase } from "@/data/projects";
import { readableOn } from "@/lib/contrast";
import { Reveal } from "../../../ui/Reveal";
import { CaseMockup } from "../CaseMockup";
import { CaseProcess } from "../CaseProcess";
import { CaseRetrospective } from "../CaseRetrospective";
import { MobileAppFlow } from "./MobileAppFlow";
import { MobileBrand } from "./MobileBrand";
import { MobileFlow } from "./MobileFlow";
import { MobileHero } from "./MobileHero";
import { MobilePillars } from "./MobilePillars";
import { MobileResearch } from "./MobileResearch";
import { MobileScope } from "./MobileScope";
import { MobileSystem } from "./MobileSystem";
import { noOrphan } from "@/lib/text";

/** Case study template for mobile app projects. Client colors come in as CSS variables. */
export function MobileCaseStudy({ project, data }: { project: Project; data: MobileCase }) {
  const theme = { "--case": data.accent, "--case-tint": data.tint, "--case-on": `var(--color-${readableOn(data.accent)})` } as CSSProperties;
  // Process 1, research 2, app flow 3, brand 4, strategy 5, colors 6, type 7; screens continue from 8.
  const firstFlow = 8;
  return (
    <div style={theme}>
      <MobileHero project={project} data={data} />
      <CaseMockup project={project} />
      <div className="bg-ink text-paper">
        <MobileScope data={data} />
        <CaseProcess data={data.process} eyebrow={`/ 01 / ${data.process.label}`} tone="dark" />
        <MobileResearch data={data} index={2} />
        <MobileAppFlow data={data} index={3} />
        <MobileBrand data={data} index={4} client={project.client} />
        <MobilePillars data={data} index={5} />
        <MobileSystem data={data} index={6} />
        <div className="flex flex-col gap-2.5">
          {data.flows.map((flow, i) => (
            <MobileFlow key={flow.title} flow={flow} index={firstFlow + i} />
          ))}
        </div>
        <CaseRetrospective data={project.retrospective} tone="dark" />
        <section className="px-gutter py-[100px] lg:py-[160px]">
          <Reveal className="mx-auto flex max-w-[860px] flex-col items-center gap-6 text-center">
            <h2 className="text-h1 font-medium">{noOrphan(data.closing.title)}</h2>
            <p className="max-w-[40em] text-body font-light text-paper/75">{data.closing.body}</p>
          </Reveal>
        </section>
      </div>
    </div>
  );
}
