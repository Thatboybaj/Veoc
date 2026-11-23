import { ClockIcon, FilesIcon, ListChecksIcon, UsersThreeIcon } from "@phosphor-icons/react/dist/ssr";
import { projectsPage, type Project, type ProjectMetricIcon } from "@/data/projects";
import { Counter } from "../../ui/Counter";
import { Reveal } from "../../ui/Reveal";
import { noOrphan } from "@/lib/text";

const icons: Record<ProjectMetricIcon, typeof ClockIcon> = {
  scope: ListChecksIcon,
  cadence: ClockIcon,
  output: FilesIcon,
  team: UsersThreeIcon,
};

/** Four scope figures (not results); each counts up when it scrolls into view. */
export function ProjectMetrics({ project }: { project: Project }) {
  return (
    <div className="w-full">
      <h2 className="sr-only">{projectsPage.resultsHeading}</h2>
      <ul className="grid gap-3.5 lg:grid-cols-4 lg:gap-2.5">
        {project.metrics.map((metric, i) => {
          const Icon = icons[metric.icon];
          return (
            <Reveal
              as="li"
              key={metric.label}
              delay={i * 0.1}
              className="flex min-h-[275px] flex-col justify-between gap-10 rounded-2xl bg-surface p-[30px]"
            >
              <div className="flex items-center justify-between">
                <Counter
                  value={metric.value}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                  className="font-mono text-[2rem] leading-none tracking-[-2px]"
                />
                <span className="flex size-11 items-center justify-center rounded-lg bg-paper text-ink/40">
                  <Icon aria-hidden size={28} weight="light" />
                </span>
              </div>
              <div className="flex max-w-[470px] flex-col gap-2.5">
                <h3 className="text-h4 font-medium">{noOrphan(metric.label)}</h3>
                <p className="text-small font-light">{metric.body}</p>
              </div>
            </Reveal>
          );
        })}
      </ul>
    </div>
  );
}
