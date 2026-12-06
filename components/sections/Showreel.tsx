"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { PlayIcon, TimerIcon, XIcon } from "@phosphor-icons/react";
import { showreel, workReel } from "@/data/home";
import { LogoMark } from "../ui/LogoMark";
import { Reveal } from "../ui/Reveal";
import { WorkReel } from "../ui/WorkReel";

/** Full-bleed poster. The play button opens the work reel in a native <dialog>. */
export function Showreel() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);

  const open = () => {
    dialog.current?.showModal();
    setPlaying(true);
  };
  const close = () => dialog.current?.close();

  return (
    <section className="relative flex h-[802px] flex-col justify-between overflow-hidden bg-ink px-gutter py-[100px] text-paper lg:h-[855px]">
      {/* Rounded edge of the light section above */}
      <div aria-hidden className="absolute inset-x-0 top-0 z-[9] h-5 rounded-b-2xl bg-paper" />
      <Image
        src={showreel.poster}
        alt=""
        fill
        sizes="100vw"
        className="object-cover"
      />
      {/* Work stills carry their own captions; dim them so the section copy leads */}
      <div aria-hidden className="absolute inset-0 bg-ink/60" />

      <Reveal className="relative z-[8] flex flex-col-reverse items-start justify-between gap-6 lg:flex-row">
        <p className="max-w-[380px] text-body font-light">{showreel.body}</p>
        <p className="flex h-9 items-center gap-1.5 rounded-full bg-paper/6 p-1.5 pr-3.5 text-small leading-[1.4]">
          <TimerIcon aria-hidden size={24} />
          {showreel.duration}
        </p>
      </Reveal>

      <button
        type="button"
        onClick={open}
        aria-label="Play showreel"
        className="group absolute left-1/2 top-1/2 z-10 flex size-[115px] -translate-1/2 items-center justify-center rounded-full border border-paper/40 bg-paper/5 backdrop-blur-sm transition-transform duration-300 ease-out-soft hover:scale-110 active:scale-95"
      >
        <PlayIcon aria-hidden size={30} weight="fill" className="transition-transform duration-300 group-hover:scale-110" />
      </button>

      <Reveal className="relative z-[8] flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
        <h2 className="max-w-[400px] text-h2 font-medium">{showreel.title}</h2>
        <LogoMark className="h-[52px] w-auto lg:h-[90px]" />
      </Reveal>

      <dialog
        ref={dialog}
        onClose={() => setPlaying(false)}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label="Showreel"
        className="m-auto w-[min(92vw,1100px)] rounded-2xl bg-ink p-0 text-paper backdrop:bg-ink/80 backdrop:backdrop-blur-sm"
      >
        {playing && (
          <WorkReel
            frames={workReel}
            sizes="(min-width: 1200px) 1100px, 92vw"
            captions
            controls
            className="aspect-[4/3] w-full rounded-2xl md:aspect-video"
          />
        )}
        <button
          type="button"
          onClick={close}
          aria-label="Close showreel"
          className="absolute right-3 top-3 z-10 flex size-11 items-center justify-center rounded-full bg-ink/70"
        >
          <XIcon aria-hidden size={20} />
        </button>
      </dialog>
    </section>
  );
}
