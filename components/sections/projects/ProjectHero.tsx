import Image from "next/image";
import type { Project } from "@/data/projects";
import { Reveal } from "../../ui/Reveal";
import { noOrphan } from "@/lib/text";

/** Concave white corner that lets the title panel cut into the image. */
function Corner({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 28 28" className={`pointer-events-none absolute size-7 text-paper ${className}`}>
      <path d="M0 0v28h28C12.536 28 0 15.464 0 0Z" fill="currentColor" />
    </svg>
  );
}

export function ProjectHero({ project }: { project: Project }) {
  return (
    <section className="bg-paper px-(--frame) pt-[84px] pb-(--frame) lg:pt-[102px]">
      <div className="relative flex min-h-[1000px] flex-col justify-end overflow-hidden rounded-t-2xl bg-ink pt-[190px] lg:min-h-[756px] lg:rounded-br-2xl">
        <Reveal onLoad className="absolute inset-x-0 top-0 bottom-[127px]">
          <Image src={project.image} alt="" fill priority sizes="100vw" className="object-cover" />
        </Reveal>
        <div aria-hidden className="absolute inset-0 bg-linear-to-b from-ink/0 from-58% to-ink to-[77.5%]" />
        {!project.coverShowsBrand && (
          <Reveal onLoad delay={0.2} className="absolute top-[31%] left-1/2 z-[2] -ml-[116px] -mt-[35px]">
            {/* Anonymised client type, in the slot the client logo used to occupy */}
            <p className="flex h-[70px] w-[232px] items-center justify-center text-center font-mono text-label text-paper uppercase">
              {project.client}
            </p>
          </Reveal>
        )}

        <div className="relative z-[4] flex flex-col-reverse lg:flex-row lg:items-end">
          <div className="relative flex flex-col gap-3.5 bg-paper px-5 pt-10 lg:min-h-[250px] lg:flex-1 lg:justify-center lg:rounded-tr-4xl lg:pt-[34px] lg:pr-20 lg:pl-[30px]">
            <Corner className="bottom-full left-0" />
            <Corner className="right-0 bottom-full -scale-x-100 lg:hidden" />
            <Corner className="bottom-0 left-full hidden lg:block" />
            <Reveal onLoad delay={0.3}>
              <h1 className="max-w-[600px] text-h1 font-medium max-md:text-[clamp(1.75rem,9vw,2.8125rem)]">{noOrphan(project.title)}</h1>
            </Reveal>
            <Reveal onLoad delay={0.4}>
              <p className="max-w-[500px] text-body font-light">{project.summary}</p>
            </Reveal>
          </div>

          <Reveal onLoad delay={0.5} className="w-full max-w-[420px] self-end text-paper lg:w-[420px]">
            <dl className="grid auto-rows-fr grid-cols-2 gap-x-[30px] gap-y-2.5 px-5 pt-3.5 pb-[50px] lg:flex lg:flex-col lg:gap-3.5 lg:pr-0 lg:pl-[30px]">
              {project.meta.map((item) => (
                <div
                  key={item.label}
                  className="flex min-w-0 flex-col items-start gap-3.5 lg:flex-row lg:items-center lg:gap-5"
                >
                  <dt className="rounded-full bg-ink-soft px-4 py-1 font-mono text-label font-light whitespace-nowrap text-paper/50 uppercase">
                    {item.label}
                  </dt>
                  <dd className="max-w-full text-small leading-[1.4] break-words">
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 transition-opacity duration-200 hover:opacity-70">
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
