import Image from "next/image";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import { legacy } from "@/data/contact";
import { Button } from "../../ui/Button";
import { Reveal } from "../../ui/Reveal";
import { ScrollText } from "../../ui/ScrollText";
import { SectionLabel } from "../../ui/SectionLabel";
import { SocialIcon } from "../../ui/SocialIcon";

const corners = ["left-[11px] top-[11px]", "right-[11px] top-[11px]", "right-[11px] bottom-[11px]", "left-[11px] bottom-[11px]"];

/** Mission statement, socials and the office card that links to the map. */
export function Legacy() {
  const { office } = legacy;
  return (
    <div className="flex flex-col gap-[60px] pt-[140px] lg:flex-row-reverse lg:gap-0 lg:pt-[180px]">
      <div className="flex flex-col items-start gap-[50px] lg:w-1/2">
        <div className="flex w-full flex-col gap-[50px] lg:max-w-[500px]">
          <Reveal>
            <SectionLabel mark="end">{legacy.label}</SectionLabel>
          </Reveal>
          <div className="flex max-w-[600px] flex-col gap-[30px] lg:gap-10">
            <ScrollText as="h2" text={legacy.statement} litUntil={legacy.litUntil} className="text-lead font-medium text-wrap" />
            <Reveal className="flex flex-col gap-[22px]">
              <p className="text-body font-light">{legacy.body}</p>
              <ul className="flex gap-2.5">
                {legacy.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="relative flex size-[34px] items-center justify-center rounded-xs bg-ink/6 transition-[background-color,color,transform] duration-200 ease-out-soft before:absolute before:-inset-[5px] hover:bg-ink hover:text-paper active:scale-90"
                    >
                      <SocialIcon name={social.icon} />
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
        <Reveal delay={0.1}>
          <Button
            href={legacy.cta.href}
            className="w-[250px] !justify-start [&>span:last-child]:flex-1 [&>span:last-child]:text-center"
          >
            {legacy.cta.label}
          </Button>
        </Reveal>
      </div>

      <Reveal className="flex flex-col items-start gap-5 lg:w-1/2 lg:gap-[30px]">
        <a
          href={office.mapHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={office.mapLabel}
          className="group relative block aspect-square w-full max-w-[320px] overflow-hidden rounded-2xl focus-visible:outline-offset-4"
        >
          <Image
            src={office.image.src}
            alt={office.image.alt}
            fill
            sizes="320px"
            className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
          />
          {/* Viewfinder frame; darkens with an arrow on hover / focus */}
          <span aria-hidden className="absolute inset-2.5 overflow-hidden rounded-lg border border-paper/30">
            <span className="absolute inset-0 flex items-center justify-center bg-ink/80 text-paper opacity-0 transition-opacity duration-300 ease-out-soft group-hover:opacity-100 group-focus-visible:opacity-100 group-active:opacity-100">
              <ArrowUpRightIcon size={40} weight="light" />
            </span>
          </span>
          {corners.map((pos) => (
            <svg key={pos} aria-hidden viewBox="0 0 14 14" className={`absolute m-2.5 size-3.5 text-paper/70 ${pos}`}>
              <path d="M7 0v14M0 7h14" stroke="currentColor" />
            </svg>
          ))}
        </a>
        <address className="font-plex text-[0.8125rem] leading-[1.6] font-medium uppercase not-italic">
          {office.address.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </address>
      </Reveal>
    </div>
  );
}
