import type { MobileCase } from "@/data/projects";
import { PhoneFrame } from "../../../ui/PhoneFrame";
import { Reveal } from "../../../ui/Reveal";
import { noOrphan } from "@/lib/text";

const offset = ["lg:translate-y-16", "lg:-translate-y-6", "lg:translate-y-10", "lg:-translate-y-10", "lg:translate-y-14"];

/** Centered scope statement, a band of screens, then the core problem. */
export function MobileScope({ data }: { data: MobileCase }) {
  return (
    <section className="flex flex-col gap-16 py-[100px] lg:gap-20 lg:py-[150px]">
      <Reveal className="mx-auto flex max-w-[860px] flex-col items-center gap-6 px-gutter text-center">
        <h2 className="text-h2 font-medium">{noOrphan(data.scope.title)}</h2>
        <p className="max-w-[46em] text-body font-light text-paper/75">{data.scope.body}</p>
      </Reveal>

      <Reveal className="overflow-hidden bg-(--case-tint) py-14 lg:py-24">
        <ul
          tabIndex={0}
          aria-label="Selected app screens"
          className="flex snap-x gap-4 overflow-x-auto px-5 [scrollbar-width:none] lg:justify-center lg:gap-6 lg:overflow-visible lg:px-10 [&::-webkit-scrollbar]:hidden"
        >
          {data.overview.map((s, i) => (
            <li key={s.src} className={`w-[220px] shrink-0 snap-center lg:w-[18%] lg:max-w-[270px] ${offset[i]}`}>
              <PhoneFrame src={s.src} alt={s.alt} sizes="(min-width: 1200px) 270px, 220px" />
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="grid gap-6 px-gutter lg:grid-cols-2 lg:gap-10">
        <div className="flex flex-col gap-5">
          <p className="font-mono text-label font-light text-paper/60 uppercase">{data.problem.label}</p>
          <h2 className="max-w-[620px] text-h2 font-medium">{noOrphan(data.problem.title)}</h2>
        </div>
        <p className="max-w-[36em] self-end text-body font-light text-paper/75">{data.problem.body}</p>
      </Reveal>
    </section>
  );
}
