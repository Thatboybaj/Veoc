import type { Project } from "@/data/projects";
import { Reveal } from "../../ui/Reveal";
import { noOrphan } from "@/lib/text";

/** Veoc Tech working principle for the engagement type, followed by the challenge paragraph. */
export function ProjectQuote({ project }: { project: Project }) {
  const { quote } = project;
  return (
    <div className="flex w-full flex-col gap-[30px] px-2.5 lg:px-[30px]">
      <Reveal>
        <figure className="flex flex-col gap-6 lg:gap-5">
          <blockquote className="text-h2 font-medium">{noOrphan(quote.text)}</blockquote>
          <figcaption className="flex flex-col gap-1.5 lg:flex-row lg:items-end lg:gap-2.5">
            <span className="flex items-center gap-2.5 text-body-sm font-light">
              <span aria-hidden className="hidden h-px w-[25px] bg-ink lg:block" />
              {quote.author}
            </span>
            <span className="text-caption font-light text-ink/70 lg:pb-0.5">{quote.role}</span>
          </figcaption>
        </figure>
      </Reveal>
      <Reveal delay={0.1}>
        <p className="max-w-[36em] text-body font-light">{project.challenge}</p>
      </Reveal>
    </div>
  );
}
