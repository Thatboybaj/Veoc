import Image from "next/image";
import { teamCardTexture, teamSocials } from "@/data/home";
import { LogoMark } from "./LogoMark";
import { SocialIcon } from "./SocialIcon";

export type TeamMember = { name: string; role: string; photo: string; quote: string; alt?: string };

/**
 * Portrait card. On hover / keyboard focus a white quote card slides over
 * the portrait (transform only).
 */
export function TeamCard({ member }: { member: TeamMember }) {
  return (
    <article
      tabIndex={0}
      className="group relative w-full overflow-hidden rounded-2xl rounded-tl-none focus-visible:outline-offset-4"
    >
      <div className="relative aspect-[330/402] overflow-hidden rounded-2xl rounded-tl-none">
        <Image
          src={member.photo}
          alt={member.alt ?? ""}
          fill
          sizes="(min-width: 1200px) 330px, (min-width: 810px) 50vw, 100vw"
          className="object-cover object-top transition-transform duration-700 ease-out-soft group-hover:scale-105"
        />
        <LogoMark className="absolute right-5 top-5 h-5 w-auto text-paper/40" />
      </div>
      <div className="flex gap-2.5 px-2.5 pt-5 pb-5">
        <span aria-hidden className="w-[3px] rounded-sm bg-paper/10" />
        <div className="flex flex-col gap-1">
          <h3 className="font-plex text-[0.8125rem] leading-[1.6] font-medium uppercase">{member.name}</h3>
          <p className="text-caption font-light text-paper/50">{member.role}</p>
        </div>
      </div>

      {/* Quote card */}
      <div className="absolute inset-0 flex -translate-x-[102%] flex-col justify-between overflow-hidden rounded-2xl rounded-tl-none bg-paper p-6 pb-5 text-ink transition-transform duration-500 ease-out-soft group-hover:translate-x-0 group-focus-within:translate-x-0 group-focus-visible:translate-x-0">
        <Image
          aria-hidden
          src={teamCardTexture}
          alt=""
          fill
          sizes="330px"
          className="object-cover opacity-30 grayscale [mask-image:linear-gradient(0deg,#000_45%,transparent)]"
        />
        <div className="relative flex flex-col gap-8">
          <div className="flex items-start justify-between">
            <ul className="flex gap-1">
              {teamSocials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Veoc Tech on ${s.label}`}
                    className="relative flex size-7 items-center justify-center rounded-full bg-ink text-paper before:absolute before:-inset-2"
                  >
                    <SocialIcon name={s.icon} size={15} weight="fill" />
                  </a>
                </li>
              ))}
            </ul>
            <LogoMark className="h-5 w-auto" />
          </div>
          <p className="text-body-lg">{member.quote}</p>
        </div>
        <div className="relative flex gap-2.5">
          <span aria-hidden className="w-[3px] rounded-sm bg-ink/10" />
          <div className="flex flex-col gap-1">
            <p className="font-plex text-[0.8125rem] leading-[1.6] font-medium uppercase">{member.name}</p>
            <p className="font-plex text-[0.6875rem] leading-normal tracking-[-0.03em] text-ink/70">{member.role}</p>
          </div>
        </div>
      </div>
    </article>
  );
}
