import { servicesPage } from "@/data/services";
import { Button } from "../../ui/Button";
import { Reveal } from "../../ui/Reveal";
import { SplitWords } from "../../ui/SplitWords";

/** The page's single h1. Sits on paper, so it clears the fixed nav itself. */
export function ServicesIntro() {
  return (
    <section className="bg-paper px-gutter pt-[140px] pb-10 lg:pt-[180px] lg:pb-[90px]">
      <Reveal onLoad>
        <p className="case-label text-ink/65">{servicesPage.label}</p>
      </Reveal>
      <div className="mt-4 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
        <h1 className="max-w-[820px] text-h1 font-normal">
          <SplitWords onLoad delay={0.1} text={servicesPage.headline} />
        </h1>
        <Reveal onLoad delay={0.5} className="flex max-w-[380px] shrink-0 flex-col items-start gap-6">
          <p className="text-body font-light text-ink/75">{servicesPage.body}</p>
          <Button href={servicesPage.cta.href}>{servicesPage.cta.label}</Button>
        </Reveal>
      </div>
    </section>
  );
}
