import type { MobileCase } from "@/data/projects";
import { Reveal } from "../../../ui/Reveal";
import { CaseLabel } from "./CaseLabel";
import { noOrphan } from "@/lib/text";

const stagger = ["", "lg:mt-16", "lg:mt-6", "lg:mt-24"];

/** Four numbered strategy cards, offset like a staircase on desktop. */
export function MobilePillars({ data, index }: { data: MobileCase; index: number }) {
  return (
    <section className="flex flex-col gap-10 px-gutter pb-[100px] lg:pb-[150px]">
      <CaseLabel index={index}>{data.pillars.label}</CaseLabel>
      <Reveal>
        <h2 className="max-w-[720px] text-h2 font-medium">{noOrphan(data.pillars.title)}</h2>
      </Reveal>
      <ul className="grid gap-2.5 md:grid-cols-2 lg:grid-cols-4">
        {data.pillars.items.map((item, i) => {
          const featured = i === 1;
          return (
            <Reveal
              as="li"
              key={item.title}
              delay={i * 0.1}
              className={`flex min-h-[320px] flex-col justify-between gap-10 rounded-2xl p-6 ${stagger[i]} ${
                featured ? "bg-(--case) text-(--case-on)" : "bg-paper text-ink"
              }`}
            >
              <span className="flex size-11 items-center justify-center rounded-full border border-current/25 font-mono text-small">
                {i + 1}
              </span>
              <div className="flex flex-col gap-2.5">
                <h3 className="text-h4 font-medium">{noOrphan(item.title)}</h3>
                <p className="text-small">{item.body}</p>
              </div>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
