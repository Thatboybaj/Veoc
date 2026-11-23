import type { MobileFlow as Flow } from "@/data/projects";
import { PhoneFrame } from "../../../ui/PhoneFrame";
import { Reveal } from "../../../ui/Reveal";
import { CaseLabel } from "./CaseLabel";
import { noOrphan } from "@/lib/text";

const stagger = ["lg:mt-0", "lg:mt-20", "lg:mt-40"];

/** One product flow: heading, rationale, then its best screens in a staircase. */
export function MobileFlow({ flow, index }: { flow: Flow; index: number }) {
  const tinted = flow.tone === "tint";
  return (
    <section
      className={`flex flex-col gap-10 py-[80px] lg:py-[120px] ${
        tinted ? "mx-(--frame) rounded-2xl bg-(--case-tint) text-ink" : ""
      }`}
    >
      <div className="flex flex-col gap-8 px-gutter">
        <CaseLabel index={index}>{flow.label}</CaseLabel>
        <Reveal className="grid gap-5 lg:grid-cols-2 lg:gap-10">
          <h2 className="text-h2 font-medium">{noOrphan(flow.title)}</h2>
          <p className={`max-w-[36em] text-body font-light ${tinted ? "" : "text-paper/75"}`}>{flow.body}</p>
        </Reveal>
        {flow.steps && (
          <Reveal>
            <ol className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
              {flow.steps.map((step, i) => (
                <li key={step} className="flex items-center gap-3 rounded-xl bg-paper px-4 py-3.5 text-small font-medium text-ink">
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

      <ul
        tabIndex={0}
        aria-label={`${flow.title} screens`}
        className="flex snap-x gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] lg:justify-center lg:gap-14 lg:overflow-visible lg:px-10 lg:pb-0 [&::-webkit-scrollbar]:hidden"
      >
        {flow.screens.map((s, i) => (
          <Reveal as="li" key={s.src} delay={i * 0.1} className={`w-[250px] shrink-0 snap-center lg:w-[320px] ${stagger[i]}`}>
            <PhoneFrame src={s.src} alt={s.alt} sizes="(min-width: 1200px) 320px, 250px" />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
