import Image from "next/image";
import { hero } from "@/data/digital-brain";
import { Button } from "../../ui/Button";
import { Reveal } from "../../ui/Reveal";

export function BrainHero() {
  return (
    <section className="bg-paper p-(--frame)">
      <div className="relative flex min-h-[calc(100svh-24px)] flex-col justify-center overflow-hidden rounded-2xl bg-ink px-5 pt-[160px] pb-[120px] text-paper lg:min-h-[668px] lg:px-10">
        <Reveal onLoad className="absolute inset-0">
          <Image src={hero.background} alt="" fill priority sizes="100vw" className="object-cover grayscale" />
          <div className="absolute inset-0 bg-ink/40" />
        </Reveal>

        <div className="relative z-[2] flex flex-col items-start gap-[30px]">
          <Reveal onLoad delay={0.2} className="flex items-center gap-5">
            <ul aria-hidden className="flex pl-[3px]">
              {hero.proof.avatars.map((src) => (
                <li key={src} className="-mr-2.5 size-[34px] overflow-hidden rounded-full ring-2 ring-paper last:mr-[3px]">
                  <Image src={src} alt="" width={34} height={34} className="size-full object-cover" />
                </li>
              ))}
            </ul>
            <p className="max-w-[190px] font-mono text-label font-light uppercase">{hero.proof.label}</p>
          </Reveal>
          <div className="flex flex-col gap-5">
            <Reveal onLoad delay={0.3}>
              <h1 className="max-w-[680px] text-h1 font-medium">{hero.title}</h1>
            </Reveal>
            <Reveal onLoad delay={0.4}>
              <p className="max-w-[430px] text-body font-light">{hero.body}</p>
            </Reveal>
          </div>
          <Reveal onLoad delay={0.5}>
            <Button href={hero.cta.href} variant="light">
              {hero.cta.label}
            </Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
