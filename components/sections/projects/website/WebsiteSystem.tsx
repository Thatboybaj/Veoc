import Image from "next/image";
import type { WebsiteCase } from "@/data/projects";
import { readableOn } from "@/lib/contrast";
import { Reveal } from "../../../ui/Reveal";
import { noOrphan } from "@/lib/text";
import { SHOT_QUALITY } from "@/lib/image";

/** Colors, typography and the closing “what we delivered” grid. */
export function WebsiteSystem({ data }: { data: WebsiteCase }) {
  const s = data.system;
  return (
    <>
      <section className="flex flex-col gap-8 px-gutter pb-[100px] lg:pb-[150px]">
        <Reveal className="flex flex-col gap-3">
          <p className="font-mono text-label font-light uppercase opacity-60">{s.label}</p>
          <h2 className="text-h2 font-medium">{noOrphan(s.title)}</h2>
        </Reveal>
        <div className="grid gap-2.5 lg:grid-cols-2">
          <Reveal className="flex flex-col justify-between gap-6 overflow-hidden rounded-2xl bg-(--case-tint) p-6 lg:p-8">
            <div className="flex flex-col gap-2">
              <h3 className="text-h4 font-medium">{noOrphan(s.typeFamily)}</h3>
              <p className="max-w-[34em] text-small">{s.typeNote}</p>
            </div>
            <Image src={s.typeSpecimen.src} alt={s.typeSpecimen.alt} width={1696} height={564} sizes="(min-width: 1200px) 45vw, 100vw" quality={SHOT_QUALITY} className="h-auto w-full rounded-lg" />
          </Reveal>
          <Reveal delay={0.1}>
            <ul className="grid h-full min-h-[420px] grid-cols-2 gap-2.5">
              {s.colors.map((c) => (
                <li
                  key={c.hex}
                  className={`flex flex-col justify-between rounded-2xl p-5 shadow-[inset_0_0_0_1px_rgb(26_26_26/0.08)] ${readableOn(c.hex) === "paper" ? "text-paper" : "text-ink"}`}
                  style={{ backgroundColor: c.hex }}
                >
                  <span className="text-body-sm font-medium">{c.name}</span>
                  <span className="flex flex-col gap-0.5">
                    <span className="tabular font-mono text-label">{c.hex}</span>
                    <span className="text-caption">{c.note}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="flex flex-col gap-8 px-gutter pb-[80px]">
        <Reveal className="flex flex-col gap-3">
          <p className="font-mono text-label font-light uppercase opacity-60">{data.delivered.label}</p>
          <h2 className="text-h2 font-medium">{noOrphan(data.delivered.title)}</h2>
        </Reveal>
        <ul className="grid gap-2.5 md:grid-cols-2 lg:grid-cols-4">
          {data.delivered.items.map((item, i) => (
            <Reveal as="li" key={item.label} delay={i * 0.1} className="flex min-h-[230px] flex-col justify-between gap-8 rounded-2xl bg-surface p-6">
              <span className="tabular text-h1 font-medium">{item.value}</span>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-body font-medium">{item.label}</h3>
                <p className="text-small font-light">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
        {data.disclaimer && <p className="text-caption text-ink/70">{data.disclaimer}</p>}
      </section>
    </>
  );
}
