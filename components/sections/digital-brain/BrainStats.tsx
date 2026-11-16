import { stats } from "@/data/digital-brain";
import { Counter } from "../../ui/Counter";
import { Reveal } from "../../ui/Reveal";

export function BrainStats() {
  return (
    <section aria-label="Key figures" className="bg-paper px-[30px] pt-20 pb-[100px] lg:px-10 lg:pt-[100px] lg:pb-[120px]">
      <dl className="grid gap-[50px] lg:grid-cols-4 lg:gap-0">
        {stats.map((s, i) => (
          <Reveal key={s.body} delay={i * 0.1} className="flex flex-col-reverse gap-5 pr-[60px]">
            <dt className="max-w-[280px] text-small font-light">{s.body}</dt>
            <dd className="font-mono text-[2rem] leading-none tracking-[-2px]">
              <Counter value={s.value} prefix={s.prefix} suffix={s.suffix} />
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
