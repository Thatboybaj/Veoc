import type { Project } from "@/data/projects";
import { servicesWork } from "@/data/services";
import { Button } from "../../ui/Button";
import { Reveal } from "../../ui/Reveal";
import { WorkTile } from "../projects/WorkTile";
import { ServicesHeading } from "./ServicesHeading";

/** Three case studies across website, mobile and product work. */
export function ServicesWork({ items }: { items: Project[] }) {
  return (
    <section className="flex flex-col gap-10 bg-paper px-gutter pb-[90px] lg:gap-14 lg:pb-[140px]">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <ServicesHeading label={servicesWork.label} title={servicesWork.title} />
        <Button href={servicesWork.all.href} size="sm">{servicesWork.all.label}</Button>
      </div>
      <ul className="grid gap-8 lg:grid-cols-3 lg:gap-2.5">
        {items.map((project, i) => (
          <Reveal as="li" key={project.slug} delay={i * 0.1}>
            <WorkTile project={project} sizes="(min-width: 1200px) 33vw, 100vw" />
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
