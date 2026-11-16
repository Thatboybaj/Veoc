import Image from "next/image";
import { projectsPage } from "@/data/projects";
import { Reveal } from "../../ui/Reveal";
import { GiantTicker } from "../../ui/Ticker";

/** Framed greyscale photo with the page title scrolling across it. */
export function ProjectsHero() {
  return (
    <section className="bg-paper p-(--frame)">
      <div className="relative overflow-hidden rounded-2xl bg-ink pt-[210px] pb-20 text-paper min-h-[441px] lg:min-h-[510px]">
        <Image src={projectsPage.hero} alt="" fill priority sizes="100vw" className="object-cover grayscale" />
        <div aria-hidden className="absolute inset-0 bg-ink/40" />
        <Reveal onLoad delay={0.2} className="relative [&_svg]:text-paper">
          <GiantTicker title={projectsPage.title} as="h1" />
        </Reveal>
      </div>
    </section>
  );
}
