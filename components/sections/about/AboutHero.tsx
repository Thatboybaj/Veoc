import { aboutHero } from "@/data/about";
import { Button } from "../../ui/Button";
import { Reveal } from "../../ui/Reveal";

export function AboutHero() {
  return (
    <section className="bg-paper p-(--frame)">
      <div className="flex flex-col items-start gap-[30px] px-5 pt-[130px] pb-10 lg:pt-[160px] lg:pr-3 lg:pb-[70px] lg:pl-10">
        <div className="flex flex-col gap-5">
          <Reveal onLoad delay={0.1}>
            <h1 className="max-w-[1080px] text-h1 font-medium max-md:text-[clamp(1.125rem,6.67vw-0.17rem,2.8125rem)]">{aboutHero.title}</h1>
          </Reveal>
          <Reveal onLoad delay={0.2}>
            <p className="max-w-[793px] text-body font-light">{aboutHero.body}</p>
          </Reveal>
        </div>
        <Reveal onLoad delay={0.3}>
          <Button href={aboutHero.cta.href}>{aboutHero.cta.label}</Button>
        </Reveal>
      </div>
    </section>
  );
}
