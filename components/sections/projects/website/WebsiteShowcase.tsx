import type { WebsiteCase } from "@/data/projects";
import { Button } from "../../../ui/Button";
import { Pic } from "../../../ui/Pic";
import { Reveal } from "../../../ui/Reveal";
import { noOrphan } from "@/lib/text";
import { SHOT_QUALITY } from "@/lib/image";

const eyebrow = "font-mono text-label font-light uppercase opacity-60";

/** UI concept, the story sections with their screens, and the mid-page call to action. */
export function WebsiteShowcase({ data }: { data: WebsiteCase }) {
  return (
    <>
      <section className="flex flex-col gap-8 px-gutter pb-[100px] lg:pb-[150px]">
        <Reveal className="grid gap-5 lg:grid-cols-[1fr_2fr]">
          <div className="flex flex-col gap-3">
            <p className={eyebrow}>{data.concepts.label}</p>
            <h2 className="text-h2 font-medium">{noOrphan(data.concepts.title)}</h2>
          </div>
          <p className="max-w-[40em] self-end text-body font-light">{data.concepts.body}</p>
        </Reveal>
        <Reveal>
          <Pic src={data.concepts.image.src} alt={data.concepts.image.alt} sizes="100vw" quality={SHOT_QUALITY} fit="contain" className="aspect-[4/3] rounded-2xl bg-(--case-tint) lg:aspect-[7/3]" />
        </Reveal>
      </section>

      {data.sections.map((section) => (
        <section key={section.title} className="flex flex-col gap-8 px-gutter pb-[100px] lg:pb-[150px]">
          <Reveal className="grid gap-5 lg:grid-cols-[1fr_2fr]">
            <div className="flex flex-col gap-3">
              <p className={eyebrow}>{section.label}</p>
              <h2 className="text-h2 font-medium">{noOrphan(section.title)}</h2>
            </div>
            <p className="max-w-[40em] self-end text-body font-light">{section.body}</p>
          </Reveal>
          <div className="grid gap-2.5 lg:grid-cols-2">
            {section.images.map((image, i) => (
              <Reveal key={image.src} delay={i * 0.1}>
                <Pic src={image.src} alt={image.alt} sizes="(min-width: 1200px) 50vw, 100vw" quality={SHOT_QUALITY} fit="contain" className="aspect-[675/584] rounded-2xl bg-(--case-tint)" />
              </Reveal>
            ))}
          </div>
        </section>
      ))}

      <section className="mx-(--frame) mb-[100px] flex flex-col items-center gap-8 rounded-2xl bg-ink px-5 py-20 text-center text-paper lg:mb-[150px] lg:py-28">
        <Reveal><p className="max-w-[820px] text-h2 font-medium">{data.statement.text}</p></Reveal>
        <Reveal delay={0.1}><Button href={data.statement.href} variant="light">{data.statement.cta}</Button></Reveal>
      </section>
    </>
  );
}
