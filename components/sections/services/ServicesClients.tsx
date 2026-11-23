import Link from "next/link";
import { clients } from "@/data/clients";
import { servicesClients } from "@/data/services";
import { ClientLogo } from "../../ui/ClientLogo";
import { Reveal } from "../../ui/Reveal";
import { ServicesHeading } from "./ServicesHeading";

/** Logo wall. Each cell links to its case study and flips to ink on hover or focus. */
export function ServicesClients() {
  return (
    <section className="flex flex-col gap-10 bg-paper px-gutter pb-[90px] lg:gap-14 lg:pb-[140px]">
      <ServicesHeading label={servicesClients.label} title={servicesClients.title} />
      <ul className="grid grid-cols-2 gap-2.5 md:grid-cols-3 lg:grid-cols-4">
        {clients.map((client, i) => (
          <Reveal as="li" key={client.slug} delay={(i % 4) * 0.06}>
            <Link
              href={`/project/${client.slug}`}
              data-cursor="View case"
              aria-label={`${client.name} case study, ${client.category}`}
              className="group relative flex h-[130px] items-center justify-center overflow-hidden rounded-2xl bg-surface transition-colors duration-300 hover:bg-ink focus-visible:bg-ink lg:h-[190px]"
            >
              <ClientLogo
                client={client}
                scale={1.3}
                className="invert transition-[filter,translate] duration-300 ease-out-soft group-hover:invert-0 group-focus-visible:invert-0 motion-reduce:transition-none lg:group-hover:-translate-y-2"
              />
              <span className="absolute bottom-4 hidden translate-y-2 case-label text-paper/80 opacity-0 transition-[opacity,translate] duration-300 ease-out-soft group-hover:translate-y-0 group-hover:opacity-100 lg:block">
                {client.category}
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
