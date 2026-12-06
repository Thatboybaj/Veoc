import Image from "next/image";
import { SHOT_QUALITY } from "@/lib/image";

type BrowserFrameProps = {
  src: string;
  alt: string;
  url: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/** Minimal browser window around a 16:10 website screenshot. */
export function BrowserFrame({ src, alt, url, sizes, priority, className = "" }: BrowserFrameProps) {
  return (
    <div className={`overflow-hidden rounded-xl bg-paper shadow-[0_0_0_1px_rgb(255_255_255/0.15),0_30px_70px_rgb(0_0_0/0.45)] ${className}`}>
      <div aria-hidden className="flex h-8 items-center gap-1.5 border-b border-ink/8 px-3">
        <i className="size-2 rounded-full bg-ink/15" />
        <i className="size-2 rounded-full bg-ink/15" />
        <i className="size-2 rounded-full bg-ink/15" />
        <span className="ml-3 truncate rounded-full bg-surface px-3 py-0.5 text-[0.625rem] text-ink/60">{url}</span>
      </div>
      <div className="relative aspect-[16/10]">
        <Image src={src} alt={alt} fill sizes={sizes} quality={SHOT_QUALITY} priority={priority} className="object-cover object-top" />
      </div>
    </div>
  );
}
