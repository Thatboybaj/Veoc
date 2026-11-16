import { BrainIcon, GaugeIcon, PlugsConnectedIcon, ShieldCheckIcon } from "@phosphor-icons/react/dist/ssr";
import { overview, type FeatureIcon } from "@/data/digital-brain";
import { Button } from "../../ui/Button";
import { Reveal } from "../../ui/Reveal";
import { ScrollText } from "../../ui/ScrollText";
import { SectionLabel } from "../../ui/SectionLabel";

const icons: Record<FeatureIcon, typeof BrainIcon> = {
  shield: ShieldCheckIcon,
  brain: BrainIcon,
  gauge: GaugeIcon,
  plugs: PlugsConnectedIcon,
};

export function BrainOverview() {
  return (
    <div className="flex flex-col gap-[50px] pt-[100px] lg:flex-row lg:gap-0 lg:pt-[180px]">
      <div className="flex flex-col items-start gap-10 lg:w-1/2 lg:gap-20 lg:pr-[60px]">
        <ScrollText
          as="h2"
          text={overview.statement}
          litUntil={overview.litUntil}
          className="max-w-[500px] text-lead font-medium"
        />
        <Reveal>
          <Button href={overview.cta.href}>{overview.cta.label}</Button>
        </Reveal>
      </div>

      <div className="flex flex-col gap-[50px] lg:w-1/2">
        <Reveal>
          <SectionLabel mark="end">{overview.label}</SectionLabel>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-[520px] text-body-sm font-light">{overview.body}</p>
        </Reveal>
        <ul className="grid gap-10 lg:grid-cols-[220px_220px]">
          {overview.features.map((f, i) => {
            const Icon = icons[f.icon];
            return (
              <Reveal as="li" key={f.icon} delay={0.1 * (i + 2)} className="flex flex-col items-start gap-5">
                <span className="flex size-11 items-center justify-center rounded-lg bg-ink text-paper">
                  <Icon aria-hidden size={28} weight="light" />
                </span>
                <p className="text-small font-light">{f.body}</p>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
