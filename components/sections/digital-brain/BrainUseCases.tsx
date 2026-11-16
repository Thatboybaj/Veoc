import Image from "next/image";
import { useCases } from "@/data/digital-brain";
import { Reveal } from "../../ui/Reveal";
import { ChatMock } from "./ChatMock";
import { ScopingMock } from "./ScopingMock";

const cards = [
  { ...useCases.scoping, Mock: ScopingMock, position: "object-center" },
  { ...useCases.growth, Mock: ChatMock, position: "object-bottom" },
];

/** Two photo cards, each with an animated glass "app window" above its copy. */
export function BrainUseCases() {
  return (
    <div className="flex flex-col gap-3 lg:flex-row">
      {cards.map(({ title, body, background, Mock, position }, i) => (
        <Reveal
          key={title}
          delay={i * 0.1}
          className="relative flex flex-col items-center justify-center gap-[70px] overflow-hidden rounded-2xl bg-ink px-[30px] pt-[60px] pb-[50px] text-paper lg:min-h-[617px] lg:flex-1 lg:gap-[120px] lg:px-10 lg:py-[60px]"
        >
          <Image
            src={background}
            alt=""
            fill
            sizes="(min-width: 1200px) 50vw, 100vw"
            className={`object-cover grayscale ${position}`}
          />
          <div aria-hidden className="absolute inset-0 bg-linear-to-b from-ink/0 to-ink to-[71%]" />
          <div className="relative w-full">
            <Mock />
          </div>
          <div className="relative flex w-full max-w-[440px] flex-col gap-2.5 lg:text-center">
            <h3 className="text-h3 font-medium">{title}</h3>
            <p className="text-body-sm font-light text-paper/80">{body}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
