import Image from "next/image";
import type { MobileCase } from "@/data/projects";
import { readableOn } from "@/lib/contrast";
import { Reveal } from "../../../ui/Reveal";
import { CaseLabel } from "./CaseLabel";
import { noOrphan } from "@/lib/text";
import { SHOT_QUALITY } from "@/lib/image";

export function MobileSystem({ data, index }: { data: MobileCase; index: number }) {
  const s = data.system;
  return (
    <section className="flex flex-col gap-10 px-gutter pb-[100px] lg:pb-[150px]">
      <CaseLabel index={index}>{s.colorsLabel}</CaseLabel>
      <Reveal className="mx-auto flex max-w-[680px] flex-col items-center gap-5 text-center">
        <h2 className="text-h2 font-medium">{noOrphan(s.colorsTitle)}</h2>
        <p className="text-body font-light text-paper/75">{s.colorsBody}</p>
      </Reveal>
      <ul className="grid grid-cols-2 gap-2.5 lg:grid-cols-8">
        {s.colors.map((c, i) => (
          <Reveal as="li" key={c.hex} delay={i * 0.05} className={i === 0 ? "col-span-2" : ""}>
            <div
              className={`flex h-[150px] flex-col justify-between rounded-2xl p-4 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)] ${
                readableOn(c.hex) === "paper" ? "text-paper" : "text-ink"
              }`}
              style={{ backgroundColor: c.hex }}
            >
              <span className="text-small font-medium">{c.name}</span>
              <span className="tabular font-mono text-label">{c.hex}</span>
            </div>
          </Reveal>
        ))}
      </ul>

      <div className="mt-[60px] flex flex-col gap-10">
        <CaseLabel index={index + 1}>{s.typeLabel}</CaseLabel>
        <Reveal className="grid items-center gap-8 rounded-2xl bg-paper p-6 text-ink lg:grid-cols-[1fr_1.4fr] lg:gap-14 lg:p-12">
          <div className="flex flex-col gap-3">
            <h2 className="text-h2 font-medium">{noOrphan(s.typeFamily)}</h2>
            <p className="font-mono text-label uppercase">{s.typeWeights}</p>
            <p className="max-w-[32em] text-small">{s.typeBody}</p>
          </div>
          <Image
            src={s.typeSpecimen.src}
            alt={s.typeSpecimen.alt}
            width={736}
            height={132}
            sizes="(min-width: 1200px) 52vw, 100vw"
            quality={SHOT_QUALITY}
            className="h-auto w-full"
          />
        </Reveal>
      </div>
    </section>
  );
}
