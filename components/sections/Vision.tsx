import { teamMembers } from "@/data/about";
import { vision } from "@/data/home";
import { Reveal } from "../ui/Reveal";
import { ScrollText } from "../ui/ScrollText";
import { SectionLabel } from "../ui/SectionLabel";
import { TeamCycle } from "../ui/TeamCycle";

export function Vision() {
  return (
    <div className="relative z-10 rounded-b-2xl bg-ink px-gutter pt-[150px] pb-[120px] text-paper lg:pt-[250px] lg:pb-[160px]">
      <div className="flex flex-col gap-[60px] lg:flex-row lg:gap-0">
        <Reveal className="lg:w-1/2">
          <TeamCycle label={vision.teamLabel} people={teamMembers} />
        </Reveal>

        <div className="flex flex-col gap-[50px] lg:w-1/2">
          <div className="flex max-w-[500px] flex-col gap-[50px]">
            <Reveal>
              <SectionLabel tone="dark" mark="end">
                {vision.label}
              </SectionLabel>
            </Reveal>
            <div className="flex flex-col gap-10">
              <ScrollText as="h2" text={vision.statement} litUntil={vision.litUntil} className="text-lead font-medium" />
              <Reveal>
                <p className="text-body font-light">{vision.body}</p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
