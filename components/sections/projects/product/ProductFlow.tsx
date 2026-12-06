import type { ProductCase } from "@/data/projects";
import { DesktopFrame } from "../../../ui/DesktopFrame";
import { PhoneFrame } from "../../../ui/PhoneFrame";
import { Reveal } from "../../../ui/Reveal";
import { CaseLabel } from "../mobile/CaseLabel";
import { noOrphan } from "@/lib/text";

type Flow = ProductCase["flows"][number];

/** One product flow: rationale, numbered stages, a lead desktop screen, supporting screens and phones. */
export function ProductFlow({ flow, index, tinted }: { flow: Flow; index: number; tinted: boolean }) {
  const [lead, ...rest] = flow.desktop;
  const phones = flow.mobile ?? [];
  return (
    <section className={`flex flex-col gap-10 py-[64px] lg:py-[100px] ${tinted ? "mx-(--frame) rounded-2xl bg-(--case-tint)" : ""}`}>
      <div className={`flex flex-col gap-8 ${tinted ? "px-[calc(var(--gutter)-var(--frame))]" : "px-gutter"}`}>
        <CaseLabel index={index}>{flow.label}</CaseLabel>
        <Reveal className="grid gap-5 lg:grid-cols-2 lg:gap-10">
          <h2 className="text-h2 font-medium">{noOrphan(flow.title)}</h2>
          <p className="max-w-[36em] self-end text-body font-light text-ink/80">{flow.body}</p>
        </Reveal>
        {flow.steps && flow.steps.length > 0 && (
          <Reveal>
            <ol className="grid gap-2 md:grid-cols-2 lg:grid-cols-4">
              {flow.steps.map((step, i) => (
                <li key={step} className={`flex min-w-0 items-center gap-3 rounded-xl px-4 py-3 text-small font-medium ${tinted ? "bg-paper" : "bg-surface"}`}>
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-(--case) font-mono text-tag text-(--case-on)">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </Reveal>
        )}
      </div>

      <div className={`grid gap-5 lg:gap-8 ${tinted ? "px-[calc(var(--gutter)-var(--frame))]" : "px-gutter"} ${phones.length ? "lg:grid-cols-[minmax(0,1fr)_260px]" : ""}`}>
        <div className="flex min-w-0 flex-col gap-5 lg:gap-8">
          {lead && (
            <Reveal>
              <DesktopFrame src={lead.src} alt={lead.alt} sizes={phones.length ? "(min-width: 1200px) 80vw, 94vw" : "94vw"} />
            </Reveal>
          )}
          {rest.length > 0 && (
            <ul className="grid gap-5 md:grid-cols-2 lg:gap-8">
              {rest.map((image, i) => {
                // An odd last screen spans both columns, so it needs the full-width file.
                const wide = rest.length % 2 === 1 && i === rest.length - 1;
                const half = phones.length ? "(min-width: 1200px) 40vw, (min-width: 810px) 46vw, 94vw" : "(min-width: 810px) 46vw, 94vw";
                const full = phones.length ? "(min-width: 1200px) 80vw, 94vw" : "94vw";
                return (
                  <Reveal as="li" key={image.src} delay={(i % 2) * 0.08} className={wide ? "md:col-span-2" : ""}>
                    <DesktopFrame src={image.src} alt={image.alt} sizes={wide ? full : half} />
                  </Reveal>
                );
              })}
            </ul>
          )}
        </div>
        {phones.length > 0 && (
          <ul
            tabIndex={0}
            aria-label={`${flow.title} on mobile`}
            className="-mx-1 flex snap-x gap-4 overflow-x-auto px-1 pb-2 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-8 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            {phones.map((image, i) => (
              <Reveal as="li" key={image.src} delay={i * 0.08} className="w-[200px] shrink-0 snap-center lg:w-full">
                <PhoneFrame src={image.src} alt={image.alt} sizes="(min-width: 1200px) 260px, 200px" />
              </Reveal>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
