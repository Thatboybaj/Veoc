import Image from "next/image";
import { command } from "@/data/digital-brain";
import { Reveal } from "../../ui/Reveal";
import { DashboardMock } from "./DashboardMock";

/** Headline panel with the browser-window product mock bleeding off its bottom (and right, below desktop). */
export function BrainCommand() {
  return (
    <div className="relative flex flex-col gap-[50px] overflow-hidden rounded-2xl bg-ink pt-[100px] pl-[30px] text-paper lg:items-center lg:gap-[60px] lg:px-10">
      <div aria-hidden className="absolute inset-y-0 right-0 w-[800px] lg:w-[1850px]">
        <Image
          src={command.background}
          alt=""
          fill
          sizes="(min-width: 1200px) 1850px, 800px"
          className="object-cover grayscale"
        />
      </div>

      <div className="relative z-[3] flex flex-col gap-5 pr-5 lg:items-center lg:pr-0 lg:text-center">
        <Reveal>
          <h2 className="max-w-[540px] text-h2 font-medium">{command.title}</h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-[460px] text-body font-light">{command.body}</p>
        </Reveal>
      </div>

      <Reveal delay={0.2} className="relative z-[3] w-[937px] lg:w-full lg:max-w-[1300px]">
        <DashboardMock className="rounded-tl-2xl lg:rounded-t-2xl" />
      </Reveal>
    </div>
  );
}
