import Link from "next/link";
import { services } from "@/data/about";
import { clients } from "@/data/clients";
import { ClientLogo } from "../../ui/ClientLogo";
import { Reveal } from "../../ui/Reveal";
import { ScrollText } from "../../ui/ScrollText";
import { SectionLabel } from "../../ui/SectionLabel";

/** Dark sheet: scroll-lit statement, client logos and the four service cards. */
export function Services() {
  return (
    <div className="relative z-10 flex flex-col gap-[60px] rounded-b-2xl bg-ink px-gutter pt-[150px] pb-[130px] text-paper lg:py-[180px]">
      <div className="flex flex-col gap-10">
        <div className="flex flex-col gap-[50px]">
          <Reveal>
            <SectionLabel tone="dark" mark="end">
              {services.label}
            </SectionLabel>
          </Reveal>
          <div className="flex flex-col gap-10">
            <ScrollText
              as="h2"
              text={services.statement}
              litUntil={services.litUntil}
              className="max-w-[860px] text-lead font-medium text-wrap"
            />
            <Reveal>
              <p className="max-w-[700px] text-body font-light">{services.body}</p>
            </Reveal>
          </div>
        </div>
        <Reveal delay={0.1}>
          <ul aria-label={services.logosLabel} className="flex flex-wrap items-center gap-2.5">
            {clients.map((client) => (
              <li key={client.slug}>
                <Link
                  href={`/project/${client.slug}`}
                  aria-label={`${client.name} case study`}
                  className="flex h-[52px] items-center rounded-sm border border-paper/15 px-5 transition-colors duration-200 hover:border-paper/40 hover:bg-paper/10"
                >
                  <ClientLogo client={client} scale={0.75} />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <ul className="grid gap-3 lg:grid-cols-4 lg:gap-2.5">
        {services.items.map((item, i) => (
          <Reveal
            as="li"
            key={item.title}
            delay={i * 0.1}
            className="flex h-[394px] flex-col justify-between rounded-2xl bg-paper/4 p-[30px]"
          >
            <svg aria-hidden viewBox="0 0 100 100" className="m-[3px] size-[100px] fill-paper/20">
              <path d={item.glyph} />
            </svg>
            <div className="flex flex-col gap-2.5">
              <h3 className="text-h4 font-medium">{item.title}</h3>
              <p className="max-w-[440px] text-small font-light">{item.body}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
