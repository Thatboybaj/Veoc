import Image from "next/image";
import { SHOT_QUALITY } from "@/lib/image";

export type DesktopFrameProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/** Slim app window around a 1440-wide product screen. Taller screens crop from the top. */
export function DesktopFrame({ src, alt, sizes, priority, className = "" }: DesktopFrameProps) {
  return (
    <div
      className={`overflow-hidden rounded-md bg-paper shadow-[0_0_0_1px_rgb(26_26_26/0.1),0_24px_60px_rgb(0_0_0/0.18)] lg:rounded-xl ${className}`}
    >
      <div aria-hidden className="flex h-5 items-center gap-1 border-b border-ink/8 px-2.5 lg:h-8 lg:gap-1.5 lg:px-3.5">
        <i className="size-1 rounded-full bg-ink/20 lg:size-2" />
        <i className="size-1 rounded-full bg-ink/20 lg:size-2" />
        <i className="size-1 rounded-full bg-ink/20 lg:size-2" />
      </div>
      <div className="relative aspect-[16/10] bg-surface">
        <Image src={src} alt={alt} fill sizes={sizes} quality={SHOT_QUALITY} priority={priority} className="object-cover object-top" />
      </div>
    </div>
  );
}
