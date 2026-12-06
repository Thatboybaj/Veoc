import type { CSSProperties, ReactNode } from "react";
import type { Retrospective } from "@/data/projects";
import { Pic } from "../../ui/Pic";
import { Reveal } from "../../ui/Reveal";
import { noOrphan } from "@/lib/text";
import { SHOT_QUALITY } from "@/lib/image";

type Tone = "light" | "dark";

type CaseRetrospectiveProps = {
  /** Renders nothing when the case has no retrospective yet */
  data?: Retrospective;
  /** Match the template around it */
  tone: Tone;
};

const tones = {
  light: { section: "bg-paper text-ink", muted: "text-ink/75", soft: "text-ink/65", line: "border-ink/15", panel: "bg-surface" },
  dark: { section: "bg-ink text-paper", muted: "text-paper/80", soft: "text-paper/70", line: "border-paper/20", panel: "bg-paper/6" },
} as const;

const pad = (n: number) => String(n).padStart(2, "0");

/** One chapter: a sticky number and name on the left, its content on the right. */
function Chapter({ index, name, tone, children }: { index: number; name: string; tone: Tone; children: ReactNode }) {
  const t = tones[tone];
  return (
    <div className={`grid gap-6 border-t py-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] lg:gap-10 lg:py-16 ${t.line}`}>
      <div>
        <p className="flex items-center gap-3 case-label lg:sticky lg:top-[110px]">
          <span aria-hidden className="size-2 shrink-0 rounded-full bg-(--retro-accent)" />
          <span className={`tabular font-mono text-label ${t.soft}`}>{pad(index)}</span>
          {name}
        </p>
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/** A label that names its column on phones and is carried by the header row on desktop. */
function Cell({ label, tone, children, strong }: { label: string; tone: Tone; children: ReactNode; strong?: boolean }) {
  const t = tones[tone];
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <span className={`case-label lg:sr-only ${t.soft}`}>{label}</span>
      <span className={strong ? "text-body font-medium" : `text-small ${t.muted}`}>{children}</span>
    </div>
  );
}

/** Three-column comparison that stacks into labelled rows on phones. */
function Ledger({ heads, rows, tone }: { heads: [string, string, string]; rows: [string, string, string][]; tone: Tone }) {
  const t = tones[tone];
  const columns = "lg:grid-cols-[minmax(0,4fr)_minmax(0,4fr)_minmax(0,5fr)]";
  return (
    <div>
      <div aria-hidden className={`hidden gap-8 border-b pb-3 case-label lg:grid ${columns} ${t.line} ${t.soft}`}>
        {heads.map((head) => (
          <span key={head}>{head}</span>
        ))}
      </div>
      <ul>
        {rows.map((row, i) => (
          <Reveal
            as="li"
            key={row[0]}
            delay={i * 0.06}
            className={`grid gap-4 border-b py-5 last:border-b-0 lg:gap-8 lg:py-6 ${columns} ${t.line}`}
          >
            <Cell label={heads[0]} tone={tone} strong>{row[0]}</Cell>
            <Cell label={heads[1]} tone={tone}>{row[1]}</Cell>
            <Cell label={heads[2]} tone={tone}>{row[2]}</Cell>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

/**
 * The strategic retrospective shown on every website, mobile and product case.
 * Inherits the client's --case and --case-tint from the template around it.
 * The accent is only used for marks, so any client color stays legible in both tones.
 */
export function CaseRetrospective({ data, tone }: CaseRetrospectiveProps) {
  if (!data) return null;
  const t = tones[tone];
  const accent = {
    "--retro-accent": tone === "dark" ? "color-mix(in srgb, var(--case) 60%, white)" : "var(--case)",
  } as CSSProperties;

  return (
    <section style={accent} aria-labelledby="retrospective-title" className={`px-gutter py-[80px] lg:py-[140px] ${t.section}`}>
      <Reveal className="flex flex-col gap-2 rounded-2xl bg-(--case-tint) p-5 text-ink lg:flex-row lg:items-baseline lg:gap-10 lg:p-6">
        <p className="shrink-0 case-label">About this section</p>
        <p className="max-w-[56em] text-body-sm">{data.disclaimer}</p>
      </Reveal>

      <div className="grid gap-8 pt-14 pb-14 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-10 lg:pt-24 lg:pb-20">
        <Reveal className="flex flex-col gap-4">
          <p className={`case-label ${t.soft}`}>Strategic retrospective</p>
          <h2 id="retrospective-title" className="max-w-[720px] text-h2 font-medium">
            How a world-class team would approach this brief
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-3 lg:self-end">
          <h3 className={`case-label ${t.soft}`}>What this reading is based on</h3>
          <ul className={`border-t ${t.line}`}>
            {data.basis.map((item) => (
              <li key={item} className={`border-b py-2.5 text-small ${t.line} ${t.muted}`}>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Chapter index={1} name="The problem" tone={tone}>
        <Reveal className="flex flex-col gap-5">
          <h3 className="max-w-[24em] text-h3 font-medium">{noOrphan(data.problem.title)}</h3>
          <p className={`max-w-[42em] text-body-lg font-light ${t.muted}`}>{data.problem.body}</p>
        </Reveal>
      </Chapter>

      <Chapter index={2} name="Why it mattered" tone={tone}>
        <Reveal className="grid gap-6 rounded-2xl bg-(--case-tint) p-5 text-ink lg:grid-cols-2 lg:gap-10 lg:p-8">
          <p className="text-body-lg">{data.whyItMattered.body}</p>
          <div className="flex flex-col gap-2">
            <h3 className="case-label text-ink/75">What was at stake</h3>
            <ol className="border-t border-ink/20">
              {data.whyItMattered.stakes.map((stake, i) => (
                <li key={stake} className="flex gap-3 border-b border-ink/20 py-3 text-small last:border-b-0">
                  <span aria-hidden className="tabular shrink-0 font-mono text-label text-ink/70">{pad(i + 1)}</span>
                  {stake}
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </Chapter>

      <Chapter index={3} name="Theoretical approach" tone={tone}>
        <Reveal className="flex flex-col gap-4">
          <h3 className="max-w-[24em] text-h3 font-medium">{noOrphan(data.approach.title)}</h3>
          <p className={`max-w-[42em] text-body font-light ${t.muted}`}>{data.approach.body}</p>
        </Reveal>
        <ol className="mt-8 lg:mt-10">
          {data.approach.steps.map((step, i) => (
            <Reveal as="li" key={step.name} delay={i * 0.06} className="relative grid grid-cols-[32px_minmax(0,1fr)] gap-4 pb-7 last:pb-0 lg:gap-5">
              {i < data.approach.steps.length - 1 && (
                <span aria-hidden className={`absolute top-8 bottom-0 left-[15.5px] border-l ${t.line}`} />
              )}
              <span aria-hidden className={`tabular flex size-8 items-center justify-center rounded-full border font-mono text-tag ${t.line}`}>
                {i + 1}
              </span>
              <div className="grid gap-1.5 pt-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-8">
                <h4 className="text-h4 font-medium">{step.name}</h4>
                <p className={`text-small ${t.muted}`}>{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Chapter>

      <Chapter index={4} name="Principles applied" tone={tone}>
        <ul className="grid gap-2.5 md:grid-cols-2">
          {data.principles.map((principle, i) => (
            <Reveal as="li" key={principle.name} delay={i * 0.06} className={`flex flex-col gap-3 rounded-2xl p-5 lg:p-6 ${t.panel}`}>
              <div className="flex flex-col gap-0.5">
                <h3 className="text-h4 font-medium">{principle.name}</h3>
                {principle.source && <p className={`text-caption ${t.soft}`}>{principle.source}</p>}
              </div>
              <p className={`text-small ${t.muted}`}>{principle.application}</p>
            </Reveal>
          ))}
        </ul>
      </Chapter>

      <Chapter index={5} name="Key decisions" tone={tone}>
        <ol className="flex flex-col gap-10 lg:gap-14">
          {data.decisions.map((item, i) => (
            <Reveal as="li" key={item.decision} className={`grid gap-5 lg:gap-10 ${item.image ? "md:grid-cols-2 md:items-center" : ""}`}>
              <div className={`flex flex-col gap-3 ${item.image && i % 2 === 1 ? "md:order-2" : ""}`}>
                <span aria-hidden className={`tabular font-mono text-label ${t.soft}`}>Decision {pad(i + 1)}</span>
                <h3 className="max-w-[26em] text-h4 font-medium">{item.decision}</h3>
                <p className={`max-w-[42em] text-small ${t.muted}`}>{item.rationale}</p>
                <p className={`mt-1 max-w-[42em] border-l-2 border-(--retro-accent) pl-3 text-small ${t.muted}`}>
                  <span className="font-medium">Visible in the design: </span>
                  {item.evidence}
                </p>
              </div>
              {item.image && (
                <Pic
                  src={item.image.src}
                  alt={item.image.alt}
                  sizes="(min-width: 1200px) 650px, (min-width: 810px) 46vw, 100vw"
                  quality={SHOT_QUALITY}
                  fit="contain"
                  className="aspect-[4/3] rounded-2xl bg-(--case-tint)"
                />
              )}
            </Reveal>
          ))}
        </ol>
      </Chapter>

      <Chapter index={6} name="Trade-offs" tone={tone}>
        <Ledger
          tone={tone}
          heads={["We would choose", "Over", "Because"]}
          rows={data.tradeoffs.map((row) => [row.chose, row.over, row.because])}
        />
      </Chapter>

      <div className={`border-b ${t.line}`}>
        <Chapter index={7} name="What to measure next" tone={tone}>
          <p className={`mb-6 max-w-[42em] text-small ${t.muted}`}>
            These are the signals to instrument next. No values are shown because none have been measured here.
          </p>
          <Ledger
            tone={tone}
            heads={["Metric", "Why it matters", "How to measure it"]}
            rows={data.measureNext.map((row) => [row.metric, row.why, row.method])}
          />
        </Chapter>
      </div>
    </section>
  );
}
