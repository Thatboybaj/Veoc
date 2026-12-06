import { collective, team } from "@/data/home";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { TeamCard } from "../ui/TeamCard";
import { noOrphan } from "@/lib/text";

export function Collective() {
  return (
    <div className="flex flex-col gap-[50px]">
      <Reveal>
        <h2 className="max-w-[1200px] text-display font-medium">{noOrphan(collective.title)}</h2>
      </Reveal>
      <Reveal delay={0.1} className="flex flex-col items-start gap-10 lg:ml-[50%]">
        <p className="max-w-[380px] text-body font-light">{collective.body}</p>
        <Button href={collective.cta.href} variant="secondary">
          {collective.cta.label}
        </Button>
      </Reveal>
      <ul className="grid gap-3.5 md:grid-cols-2 lg:grid-cols-4">
        {team.map((member, i) => (
          <Reveal as="li" key={member.name} variant="slideLeft" delay={i * 0.1}>
            <TeamCard member={{ ...member, photo: member.cardPhoto ?? member.photo }} />
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
