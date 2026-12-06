import { QuotesIcon } from "@phosphor-icons/react/dist/ssr";
import { aboutTeam, teamMembers } from "@/data/about";
import { team } from "@/data/home";
import { SHOT_QUALITY } from "@/lib/image";
import { Button } from "../../ui/Button";
import { LogoMark } from "../../ui/LogoMark";
import { Pic } from "../../ui/Pic";
import { Reveal } from "../../ui/Reveal";
import { SectionLabel } from "../../ui/SectionLabel";

const tag = "flex h-7 w-fit items-center rounded-full px-3 font-mono text-tag uppercase";

/**
 * Dark block after Services: the founder card beside a contact card,
 * then a grid of everyone on the team. The founder comes from `team` in data/home.ts
 * (shared with the home page's Collective); the grid from `teamMembers` in data/about.ts.
 */
export function Team() {
  const founder = team.find((member) => member.kind === "founder");

  return (
    <section
      aria-labelledby="about-team-title"
      className="px-gutter pb-[130px] text-paper lg:pb-[180px]"
    >
      <div className="flex flex-col gap-[60px] border-t border-paper/10 pt-[100px] lg:gap-[80px] lg:pt-[150px]">
        <div className="flex flex-col gap-[50px]">
          <Reveal>
            <SectionLabel tone="dark">{aboutTeam.label}</SectionLabel>
          </Reveal>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-[70px]">
            <Reveal delay={0.1}>
              <h2 id="about-team-title" className="max-w-[760px] text-h2 font-medium text-wrap">
                {aboutTeam.title}
              </h2>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="max-w-[440px] text-body font-light text-paper/70">{aboutTeam.body}</p>
            </Reveal>
          </div>
        </div>

        <div className="grid gap-3 lg:grid-cols-12 lg:gap-2.5">
          {founder && (
            <Reveal className="lg:col-span-7">
              <article
                aria-labelledby="about-team-founder"
                className="flex h-full flex-col gap-2.5 rounded-2xl bg-paper/4 p-2.5 md:flex-row"
              >
                <div className="relative md:w-[46%] md:shrink-0">
                  <Pic
                    src={founder.photo}
                    alt={founder.alt}
                    sizes="(min-width: 1200px) 370px, (min-width: 810px) 46vw, 100vw"
                    className="aspect-[4/5] w-full rounded-[13px] md:aspect-auto md:h-full md:min-h-[480px]"
                    imgClassName="object-top"
                  />
                  <p className={`${tag} absolute top-4 left-4 bg-paper text-ink`}>{aboutTeam.founderTag}</p>
                  <LogoMark className="absolute top-5 right-5 h-5 w-auto text-paper/60" />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-10 px-2.5 pt-5 pb-5 md:px-5 lg:px-6">
                  <div className="flex flex-col gap-5">
                    <div className="flex flex-col gap-1.5">
                      <h3 id="about-team-founder" className="text-h3 font-medium">
                        {founder.name}
                      </h3>
                      <p className="font-plex text-[0.8125rem] leading-[1.6] uppercase text-paper/60">{founder.role}</p>
                    </div>
                    <p className="max-w-[440px] text-body-sm font-light text-paper/75">{founder.bio}</p>
                  </div>
                  <figure className="relative flex gap-2.5">
                    <span aria-hidden className="w-[3px] shrink-0 rounded-sm bg-paper/10" />
                    <div className="flex flex-col gap-3 pl-1">
                      <QuotesIcon aria-hidden size={22} weight="fill" className="opacity-20" />
                      <blockquote className="text-quote">{founder.quote}</blockquote>
                    </div>
                  </figure>
                </div>
              </article>
            </Reveal>
          )}

          <div className="flex flex-col lg:col-span-5">
            <Reveal
              delay={0.15}
              className="flex flex-1 flex-col items-start justify-between gap-8 rounded-2xl bg-paper p-5 text-ink lg:p-6"
            >
              <div className="flex flex-col gap-2">
                <h3 className="text-h4 font-medium">{aboutTeam.cta.title}</h3>
                <p className="max-w-[420px] text-small font-light text-ink/70">{aboutTeam.cta.body}</p>
              </div>
              <Button href={aboutTeam.cta.href} size="sm">
                {aboutTeam.cta.label}
              </Button>
            </Reveal>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <Reveal className="flex items-center justify-between px-1 pb-2.5">
            <p id="about-team-people" className="font-mono text-label font-light uppercase">
              {aboutTeam.rolesLabel}
            </p>
            <p aria-hidden className="font-mono text-label font-light text-paper/50">
              {String(teamMembers.length).padStart(2, "0")}
            </p>
          </Reveal>
          <ul aria-labelledby="about-team-people" className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {teamMembers.map((person, i) => (
              <Reveal
                as="li"
                key={person.photo}
                delay={(i % 4) * 0.08}
                className="flex flex-col gap-3.5 rounded-2xl bg-paper/4 p-2.5 pb-4"
              >
                <Pic
                  src={person.photo}
                  alt={person.alt}
                  sizes="(min-width: 1200px) 25vw, 50vw"
                  quality={SHOT_QUALITY}
                  className="aspect-[3/4] w-full rounded-[13px]"
                  imgClassName="object-top"
                />
                <h3 className="px-1.5 text-h4 font-medium">{person.role}</h3>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
