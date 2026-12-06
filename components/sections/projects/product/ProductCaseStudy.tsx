import type { CSSProperties } from "react";
import type { ProductCase, Project } from "@/data/projects";
import { Reveal } from "../../../ui/Reveal";
import { CaseMockup } from "../CaseMockup";
import { CaseProcess } from "../CaseProcess";
import { CaseRetrospective } from "../CaseRetrospective";
import { ProductResponsive, ProductStates, ProductSystem } from "./ProductDetails";
import { ProductFlow } from "./ProductFlow";
import { ProductHero } from "./ProductHero";
import { ProductOverview } from "./ProductOverview";
import { noOrphan } from "@/lib/text";

/**
 * Case study template for desktop web apps. Add a `product` object to a project
 * in `data/cases/<slug>.ts` and its page uses this layout with the client's colors.
 */
export function ProductCaseStudy({ project, data }: { project: Project; data: ProductCase }) {
  const theme = {
    "--case": data.accent,
    "--case-tint": data.tint,
    "--case-deep": data.deep,
    "--case-on": `var(--color-${data.on})`,
  } as CSSProperties;

  // Section numbers skip anything this case leaves empty.
  let n = 0;
  const next = (show: boolean) => (show ? ++n : 0);
  const modulesIndex = next(data.modules.items.length > 0);
  const processIndex = next(data.process.stages.length > 0);
  const flowsStart = n + 1;
  n += data.flows.length;
  const statesIndex = next(data.states.items.length > 0);
  const systemIndex = next(data.system.colors.length > 0 || Boolean(data.system.typeFamily));
  const responsiveIndex = next(data.responsive.pairs.length > 0);

  return (
    <div style={theme} className="bg-paper text-ink">
      <ProductHero project={project} data={data} />
      <CaseMockup project={project} />
      <ProductOverview project={project} data={data} modulesIndex={modulesIndex} />
      {processIndex > 0 && (
        <CaseProcess data={data.process} eyebrow={`/ ${String(processIndex).padStart(2, "0")} / ${data.process.label}`} tone="light" />
      )}
      {data.flows.length > 0 && (
        <div className="flex flex-col gap-2.5">
          {data.flows.map((flow, i) => (
            <ProductFlow key={flow.title} flow={flow} index={flowsStart + i} tinted={i % 2 === 1} />
          ))}
        </div>
      )}
      <ProductStates data={data.states} index={statesIndex} />
      <ProductSystem data={data.system} index={systemIndex} />
      <ProductResponsive data={data.responsive} index={responsiveIndex} />
      <CaseRetrospective data={project.retrospective} tone="dark" />
      <section className="px-gutter py-[100px] lg:py-[160px]">
        <Reveal className="mx-auto flex max-w-[860px] flex-col items-center gap-6 text-center">
          <h2 className="text-h1 font-medium">{noOrphan(data.closing.title)}</h2>
          {data.closing.body && <p className="max-w-[40em] text-body font-light text-ink/75">{data.closing.body}</p>}
        </Reveal>
      </section>
    </div>
  );
}
