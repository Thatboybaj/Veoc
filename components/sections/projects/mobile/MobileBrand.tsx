import Image from "next/image";
import { SHOT_QUALITY } from "@/lib/image";
import type { MobileCase } from "@/data/projects";
import { Reveal } from "../../../ui/Reveal";
import { CaseLabel } from "./CaseLabel";
import { noOrphan } from "@/lib/text";

/** Logo story with app-icon tiles on brand, dark and tinted grounds. */
export function MobileBrand({ data, index, client }: { data: MobileCase; index: number; client: string }) {
  return (
    <section className="flex flex-col gap-10 px-gutter pb-[100px] lg:pb-[150px]">
      <CaseLabel index={index}>{data.brand.label}</CaseLabel>
      <Reveal className="mx-auto flex max-w-[760px] flex-col items-center gap-5 text-center">
        <h2 className="text-h2 font-medium">{noOrphan(data.brand.title)}</h2>
        <p className="text-body font-light text-paper/75">{data.brand.body}</p>
      </Reveal>
      <div className="grid gap-2.5 md:grid-cols-3">
        <Reveal className="flex aspect-square items-center justify-center rounded-2xl bg-(--case)">
          <Image src={data.logo} alt={`${client} logo`} width={640} height={427} quality={SHOT_QUALITY} className="h-auto w-[42%]" />
        </Reveal>
        <Reveal delay={0.1} className="flex aspect-square items-center justify-center rounded-2xl bg-ink-raised">
          <span className="flex aspect-square w-[42%] items-center justify-center rounded-[24%] bg-(--case) shadow-[0_20px_40px_rgb(0_0_0/0.4)]">
            <Image src={data.logo} alt={`${client} app icon`} width={320} height={213} quality={SHOT_QUALITY} className="h-auto w-[62%]" />
          </span>
        </Reveal>
        <Reveal delay={0.2} className="flex aspect-square items-center justify-center rounded-2xl bg-(--case-tint)">
          <span className="flex aspect-square w-[30%] items-center justify-center rounded-full bg-(--case)">
            <Image src={data.logo} alt={`${client} avatar mark`} width={256} height={171} quality={SHOT_QUALITY} className="h-auto w-[60%]" />
          </span>
        </Reveal>
      </div>
    </section>
  );
}
