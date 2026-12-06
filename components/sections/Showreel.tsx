"use client";

import { useRef } from "react";
import Image from "next/image";
import { PlayIcon, TimerIcon, XIcon } from "@phosphor-icons/react";
import { showreel } from "@/data/home";
import { LogoMark } from "../ui/LogoMark";
import { Reveal } from "../ui/Reveal";

/** Full-bleed video poster. The play button opens the film in a native <dialog>. */
export function Showreel() {
  const dialog = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  const open = () => {
    dialog.current?.showModal();
    video.current?.play().catch(() => {});
  };
  const close = () => {
    video.current?.pause();
    dialog.current?.close();
  };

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
        onClose={() => video.current?.pause()}
        onClick={(e) => e.target === e.currentTarget && close()}
        aria-label="Showreel video"
        className="m-auto w-[min(92vw,1100px)] rounded-2xl bg-ink p-0 text-paper backdrop:bg-ink/80 backdrop:backdrop-blur-sm"
      >
        <video ref={video} src={showreel.video} controls loop playsInline preload="none" className="aspect-video w-full rounded-2xl object-cover" />
        <button
          type="button"
          onClick={close}
          aria-label="Close video"
          className="absolute right-3 top-3 flex size-11 items-center justify-center rounded-full bg-ink/70"
        >
          <XIcon aria-hidden size={20} />
        </button>
      </dialog>
    </section>
  );
}
