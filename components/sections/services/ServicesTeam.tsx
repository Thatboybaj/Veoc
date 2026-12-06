import { servicesTeam } from "@/data/services";
import { Counter } from "../../ui/Counter";
import { Reveal } from "../../ui/Reveal";
import { ScrollText } from "../../ui/ScrollText";

/** Scroll-lit statement, disciplines and count-up facts. Every figure comes from the site's own data. */
export function ServicesTeam({ caseCount }: { caseCount: number }) {
  const stats = [{ value: caseCount, label: servicesTeam.casesLabel }, ...servicesTeam.stats];
  return (
    <section aria-label={servicesTeam.label} className="flex flex-col gap-12 bg-paper px-gutter pb-[90px] lg:gap-16 lg:pb-[140px]">
      <div className="flex flex-col gap-5">
        <p className="case-label text-ink/65">{servicesTeam.label}</p>
        <ScrollText as="h2" text={servicesTeam.statement} litUntil={0} className="max-w-[1000px] text-lead font-medium text-wrap" />
      </div>
      <Reveal>
        <ul className="flex flex-wrap gap-2" aria-label="Disciplines">
          {servicesTeam.roles.map((role) => (
            <li key={role} className="rounded-full bg-surface px-4 py-2 text-small text-ink/80">
              {role}
            </li>
          ))}
        </ul>
      </Reveal>
      <dl className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 0.08} className="flex min-h-[190px] flex-col justify-between gap-6 rounded-2xl bg-surface p-5 lg:min-h-[260px] lg:p-7">
            <dd className="font-display text-[clamp(2.75rem,2rem+3vw,5rem)] leading-none font-normal">
              <Counter value={stat.value} />
            </dd>
            <dt className="text-small text-ink/75">{stat.label}</dt>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
