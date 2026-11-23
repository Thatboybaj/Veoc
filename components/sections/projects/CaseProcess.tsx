import type { CaseProcess as Process } from "@/data/projects";
import { Reveal } from "../../ui/Reveal";
import { noOrphan } from "@/lib/text";

/** Process board: one column per stage, stepping down on desktop. Used by app and website case studies. */
export function CaseProcess({ data, eyebrow, tone }: { data: Process; eyebrow: string; tone: "dark" | "light" }) {
  const dark = tone === "dark";
  return (
    <section className="flex flex-col gap-10 px-gutter pb-[100px] lg:pb-[150px]">
      <Reveal>
        <p className="font-mono text-label font-light uppercase opacity-60">{eyebrow}</p>
      </Reveal>
      <Reveal className="grid gap-5 lg:grid-cols-2 lg:gap-10">
        <h2 className="max-w-[640px] text-h2 font-medium">{noOrphan(data.title)}</h2>
        <p className={`max-w-[36em] self-end text-body font-light ${dark ? "text-paper/75" : "text-ink/75"}`}>{data.body}</p>
      </Reveal>
      <ol className="grid gap-2.5 md:grid-cols-2 lg:grid-cols-4">
        {data.stages.map((stage, i) => (
          <Reveal
            as="li"
            key={stage.name}
            delay={i * 0.1}
            className={`flex flex-col gap-6 rounded-2xl p-5 lg:min-h-[300px] ${dark ? "bg-paper/6" : "bg-(--case-tint)"}`}
          >
            <div className="flex items-center gap-3">
              <span className="flex size-8 items-center justify-center rounded-full bg-(--case) font-mono text-tag text-(--case-on)">
                {i + 1}
              </span>
              <h3 className="text-h4 font-medium">{stage.name}</h3>
            </div>
            <ul className="flex flex-col gap-1.5">
              {stage.items.map((item) => (
                <li key={item} className={`rounded-lg px-3.5 py-2.5 text-small ${dark ? "bg-paper/8" : "bg-paper"}`}>
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
