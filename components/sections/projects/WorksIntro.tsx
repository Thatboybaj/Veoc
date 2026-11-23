import { ScrollText } from "@/components/ui/ScrollText";
import { projectsPage } from "@/data/projects";
import { site } from "@/data/site";

const sentence = "Websites, apps and products, each read here for the reasoning behind it.";
const sentenceType = "text-[1.5625rem] leading-[1.335] font-normal";

/** Portfolio header: label and scroll-lit sentence on the left, the page's h1 at 58% of the width. */
export function WorksIntro() {
  return (
    <section className="bg-paper px-gutter pt-[120px] pb-[38px] lg:pt-[170px] lg:pb-[90px]">
      <div className="lg:flex lg:min-h-[214px] lg:justify-between">
        <div>
          <p className="font-display text-[1rem] leading-[1.05] font-medium text-ink/60 lg:text-[1.125rem]">
            {projectsPage.title}
          </p>
          <div className="relative mt-[65px] hidden w-[356px] lg:block">
            <span aria-hidden className="absolute top-[14px] -left-4 size-1.5 rounded-full bg-ink" />
            {/* Muted copy underneath, so letters not yet lit by scroll still read at 4.5:1. */}
            <p aria-hidden className={`absolute inset-0 text-ink/60 ${sentenceType}`}>
              {sentence.split(" ").map((word, i) => (
                <span key={i} className="inline-block whitespace-pre">
                  {word}{" "}
                </span>
              ))}
            </p>
            <ScrollText text={sentence} litUntil={24} className={`relative text-ink ${sentenceType}`} />
          </div>
        </div>
        <div className="mt-[15px] lg:mt-0 lg:w-[41.33%]">
          <h1 className="text-[clamp(2.0625rem,1.436rem+2.571vw,3.75rem)] leading-[1.125] font-normal tracking-[-0.03em] text-ink [text-wrap:balance]">
            Work shaped by the problem
          </h1>
          <a
            href={site.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-[60px] hidden text-[1rem] leading-[1.2] font-medium tracking-[-0.02em] text-ink/70 transition-colors hover:text-ink lg:inline-block"
          >
            Schedule Meeting
          </a>
        </div>
      </div>
    </section>
  );
}
