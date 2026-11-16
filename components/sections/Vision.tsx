import Image from "next/image";
import { vision } from "@/data/home";
import { Reveal } from "../ui/Reveal";
import { ScrollText } from "../ui/ScrollText";
import { SectionLabel } from "../ui/SectionLabel";

const corners = ["left-[11px] top-[11px]", "right-[11px] top-[11px]", "right-[11px] bottom-[11px]", "left-[11px] bottom-[11px]"];

export function Vision() {
  return (
    <div className="relative z-10 rounded-b-2xl bg-ink px-gutter pt-[150px] pb-[120px] text-paper lg:pt-[250px] lg:pb-[160px]">
      <div className="flex flex-col gap-[60px] lg:flex-row lg:gap-0">
        <Reveal className="flex flex-col gap-[30px] lg:w-1/2">
          <div className="relative aspect-square w-full max-w-[320px] overflow-hidden rounded-2xl">
            <Image
              src={vision.founder.photo}
              alt={`${vision.founder.name}, ${vision.founder.role}`}
              fill
              sizes="320px"
              className="object-cover object-[50%_62%]"
            />
            {/* Viewfinder frame */}
            <div aria-hidden className="absolute inset-2.5 rounded-lg border border-paper/30">
              {corners.map((pos) => (
                <svg key={pos} viewBox="0 0 14 14" className={`absolute size-3.5 text-paper/70 ${pos}`}>
                  <path d="M7 0v14M0 7h14" stroke="currentColor" />
                </svg>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <p className="font-mono text-label font-light uppercase">{vision.founder.name}</p>
            <p className="text-caption font-light text-paper/70">{vision.founder.role}</p>
          </div>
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
