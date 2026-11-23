import type { MobileCase } from "@/data/projects";
import { Reveal } from "../../../ui/Reveal";
import { CaseLabel } from "./CaseLabel";
import { noOrphan } from "@/lib/text";

const Connector = () => <span aria-hidden className="mx-auto block h-5 w-px bg-ink/30" />;

/** App flow diagram: shared entry, one lane per role, a shared hub, then the possible outcomes. */
export function MobileAppFlow({ data, index }: { data: MobileCase; index: number }) {
  const f = data.appFlow;
  return (
    <section className="flex flex-col gap-10 px-gutter pb-[100px] lg:pb-[150px]">
      <CaseLabel index={index}>{f.label}</CaseLabel>
      <Reveal className="grid gap-5 lg:grid-cols-2 lg:gap-10">
        <h2 className="max-w-[640px] text-h2 font-medium">{noOrphan(f.title)}</h2>
        <p className="max-w-[36em] self-end text-body font-light text-paper/75">{f.body}</p>
      </Reveal>

      <Reveal className="rounded-2xl bg-(--case-tint) p-4 text-ink lg:p-10">
        <figure aria-label={`${f.title} Entry, then buyer and seller journeys, then escrow and its outcomes.`}>
          <ol className="mx-auto flex max-w-[760px] flex-col items-stretch gap-2 md:flex-row md:items-center">
            {f.entry.map((step, i) => (
              <li key={step} className="flex flex-1 flex-col items-center gap-2 md:flex-row">
                {i > 0 && <span aria-hidden className="h-3 w-px bg-ink/30 md:h-px md:w-5" />}
                <span className="w-full rounded-lg bg-ink px-3 py-2.5 text-center text-small text-paper">{step}</span>
              </li>
            ))}
          </ol>
          <Connector />

          <div className="grid gap-4 md:grid-cols-2 lg:mx-auto lg:max-w-[880px] lg:gap-16">
            {f.lanes.map((lane) => (
              <div key={lane.name} className="flex flex-col">
                <h3 className="rounded-lg bg-(--case) px-3 py-2.5 text-center text-small font-medium text-(--case-on)">{lane.name}</h3>
                <ol className="flex flex-col">
                  {lane.steps.map((step) => (
                    <li key={step}>
                      <Connector />
                      <span className="block rounded-lg bg-paper px-3 py-2.5 text-center text-small shadow-[0_0_0_1px_rgb(26_26_26/0.08)]">
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
          <Connector />

          <div className="mx-auto max-w-[880px] rounded-xl bg-(--case) px-5 py-4 text-center text-(--case-on)">
            <p className="text-body font-medium">{f.hub.title}</p>
            <p className="text-small">{f.hub.body}</p>
          </div>
          <Connector />

          <ul className="mx-auto grid max-w-[880px] gap-2.5 md:grid-cols-3">
            {f.outcomes.map((o) => (
              <li key={o.title} className="flex flex-col gap-1 rounded-xl bg-paper p-4 shadow-[0_0_0_1px_rgb(26_26_26/0.08)]">
                <p className="text-small font-medium">{o.title}</p>
                <p className="text-caption leading-[1.45]">{o.body}</p>
              </li>
            ))}
          </ul>
        </figure>
      </Reveal>
    </section>
  );
}
