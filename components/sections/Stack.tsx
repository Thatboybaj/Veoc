import Image from "next/image";
import { stack } from "@/data/home";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";

type IconName = (typeof stack.features)[number]["icon"];

/** Small looping line illustrations (CSS transforms only, paused for reduced motion). */
function FeatureIcon({ name }: { name: IconName }) {
  if (name === "lens") {
    return (
      <svg aria-hidden viewBox="0 0 40 56" className="h-[55px] w-10 overflow-visible" fill="none" stroke="currentColor">
        <g data-loop style={{ transformOrigin: "14px 40px", animation: "eq 3s ease-in-out infinite", ["--eq" as string]: "-4px" }}>
          <circle cx="16" cy="18" r="10.5" strokeWidth="1.2" />
          <path d="M11 27 6 52" strokeWidth="2.4" strokeLinecap="round" />
        </g>
        <path d="M31 4v8M27 8h8" strokeWidth="1" data-loop style={{ transformOrigin: "31px 8px", animation: "orbit 4s linear infinite" }} />
      </svg>
    );
  }
  if (name === "orbit") {
    return (
      <span aria-hidden className="relative block size-11">
        <span className="absolute inset-0 rounded-full border border-paper" />
        <span className="absolute inset-[9px] rounded-full border border-paper/60" />
        <span className="absolute left-1/2 top-1/2 size-[7px] -translate-1/2 rounded-full bg-paper" />
        <span data-loop className="absolute inset-0" style={{ animation: "orbit 6s linear infinite" }}>
          <span className="absolute -top-[3px] left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-paper" />
        </span>
        <span data-loop className="absolute inset-[9px]" style={{ animation: "orbit 3s linear infinite reverse" }}>
          <span className="absolute -right-[3px] top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-paper" />
        </span>
      </span>
    );
  }
  if (name === "equalizer") {
    return (
      <span aria-hidden className="flex h-11 items-end gap-px">
        {[9, 22, 15, 28].map((top, i) => (
          <span key={i} className="relative h-11 w-[7px]">
            <span className="absolute inset-y-0 left-[2px] w-px bg-paper" />
            <span
              data-loop
              className="absolute left-0 h-[3px] w-[7px] bg-paper"
              style={{ top, animation: `eq ${2 + i * 0.4}s ease-in-out infinite`, ["--eq" as string]: `${i % 2 ? -12 : 10}px` }}
            />
          </span>
        ))}
      </span>
    );
  }
  return (
    <span aria-hidden className="relative block h-[43px] w-[34px]">
      <svg viewBox="0 0 9 9" className="absolute left-3 top-0 size-[9px] rotate-180 fill-paper">
        <path d="M4.5 1.1 8.4 7.9H.6Z" />
      </svg>
      <span className="absolute inset-x-0 bottom-1 overflow-hidden border-x border-paper/60 [mask-image:linear-gradient(90deg,transparent,#000_30%,#000_70%,transparent)]">
        <span data-loop className="flex w-max gap-[7px] px-1 font-glyph text-body leading-[1.2] tracking-normal" style={{ animation: "lang-scroll 12s linear infinite" }}>
          {[...stack.languages, ...stack.languages].map((l, i) => (
            <span key={i}>{l}</span>
          ))}
        </span>
      </span>
    </span>
  );
}

export function Stack() {
  return (
    <div className="relative z-[6] bg-ink text-paper">
      {/* Second "sheet" peeking out under the section above */}
      <div aria-hidden className="absolute inset-x-0 -top-10 z-[1] h-[70px] rounded-b-2xl bg-ink-raised" />
      <div className="flex flex-col gap-20 px-gutter py-[130px] lg:px-[60px] lg:py-[180px]">
        <Reveal className="flex flex-col gap-10 lg:flex-row lg:gap-0">
          <p className="max-w-[380px] font-mono text-label leading-[1.7] font-extralight uppercase lg:w-1/2 lg:max-w-none lg:pr-[280px]">
            {stack.note}
          </p>
          <div className="flex flex-col items-start gap-8 lg:w-1/2 lg:flex-row lg:justify-between lg:pl-[22px]">
            <ul aria-label={stack.modelsLabel} className="flex h-11 items-center">
              {stack.models.map((src, i) => (
                <li
                  key={src}
                  className="-ml-3.5 flex size-11 items-center justify-center rounded-full bg-paper shadow-[-7px_0_5px_1px_rgb(0_0_0/0.12)] first:ml-0"
                  style={{ zIndex: i }}
                >
                  <Image src={src} alt="" width={21} height={21} className="size-[21px] object-contain opacity-90 invert" />
                </li>
              ))}
            </ul>
            <Button href={stack.cta.href} variant="secondary">
              {stack.cta.label}
            </Button>
          </div>
        </Reveal>

        <ul className="grid gap-y-12 md:grid-cols-2 lg:grid-cols-4">
          {stack.features.map((f, i) => (
            <Reveal as="li" key={f.icon} delay={i * 0.1} className={`flex flex-col gap-[30px] ${i ? "lg:pl-[50px]" : ""}`}>
              <div className="flex h-[55px] items-end">
                <FeatureIcon name={f.icon} />
              </div>
              <span aria-hidden className="h-px w-full bg-paper/10" />
              <p className="max-w-[210px] text-body-sm font-light">{f.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </div>
  );
}
