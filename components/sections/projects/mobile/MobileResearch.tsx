import { ArrowRightIcon, CheckIcon, WarningIcon } from "@phosphor-icons/react/dist/ssr";
import type { MobileCase } from "@/data/projects";
import { Reveal } from "../../../ui/Reveal";
import { CaseLabel } from "./CaseLabel";
import { noOrphan } from "@/lib/text";

/** Personas for each side of the product and the design decisions they led to. */
export function MobileResearch({ data, index }: { data: MobileCase; index: number }) {
  const r = data.research;
  return (
    <section className="flex flex-col gap-10 px-gutter pb-[100px] lg:pb-[150px]">
      <CaseLabel index={index}>{r.label}</CaseLabel>
      <Reveal className="grid gap-5 lg:grid-cols-2 lg:gap-10">
        <h2 className="max-w-[640px] text-h2 font-medium">{noOrphan(r.title)}</h2>
        <div className="flex max-w-[36em] flex-col gap-3 self-end">
          <p className="text-body font-light text-paper/75">{r.body}</p>
          {r.note && <p className="font-mono text-label uppercase text-paper/70">{r.note}</p>}
        </div>
      </Reveal>

      <div className="grid gap-2.5 lg:grid-cols-2">
        {r.personas.map((persona, i) => (
          <Reveal
            key={persona.name}
            delay={i * 0.1}
            className={`flex flex-col gap-7 rounded-2xl p-6 lg:p-8 ${i === 0 ? "bg-(--case-tint) text-ink" : "bg-(--case) text-(--case-on)"}`}
          >
            <div className="flex flex-col gap-1">
              <h3 className="text-h4 font-medium">{persona.name}</h3>
              <p className="font-mono text-label uppercase">{persona.role}</p>
            </div>
            <p className="max-w-[36em] text-body-sm">{persona.background}</p>
            <div className="grid gap-2.5 md:grid-cols-2">
              {[
                { title: "Goals", items: persona.goals, Icon: CheckIcon },
                { title: "Frictions", items: persona.frictions, Icon: WarningIcon },
              ].map(({ title, items, Icon }) => (
                <div key={title} className="flex flex-col gap-3 rounded-xl bg-paper p-4 text-ink">
                  <h4 className="font-mono text-label uppercase">{title}</h4>
                  <ul className="flex flex-col gap-2.5">
                    {items.map((item) => (
                      <li key={item} className="flex gap-2 text-small leading-[1.35]">
                        <Icon aria-hidden size={16} className="mt-0.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <ul className="grid gap-2.5 lg:grid-cols-3">
          {r.insights.map((insight) => (
            <li key={insight.finding} className="flex flex-col gap-3 rounded-2xl bg-paper/6 p-5">
              <p className="text-body font-medium">{insight.finding}</p>
              <p className="flex gap-2 text-small text-paper/75">
                <ArrowRightIcon aria-hidden size={16} className="mt-0.5 shrink-0 text-(--case)" />
                {insight.decision}
              </p>
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
