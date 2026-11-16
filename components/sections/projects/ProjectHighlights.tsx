import { CheckCircleIcon } from "@phosphor-icons/react/dist/ssr";
import { projectsPage, type Project } from "@/data/projects";
import { Reveal } from "../../ui/Reveal";

export function ProjectHighlights({ project }: { project: Project }) {
  return (
    <Reveal className="w-full rounded-2xl bg-surface px-5 py-10 lg:px-[30px]">
      <h2 className="sr-only">{projectsPage.highlightsHeading}</h2>
      <ul className="grid gap-8 lg:grid-cols-2 lg:gap-x-[30px]">
        {project.highlights.map((item) => (
          <li key={item} className="flex items-start gap-2 tracking-normal lg:max-w-[400px]">
            <CheckCircleIcon aria-hidden size={24} weight="fill" className="shrink-0" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}
