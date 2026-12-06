import Image from "next/image";
import { SHOT_QUALITY } from "@/lib/image";

type PhoneFrameProps = {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/** Device bezel around a 402 × 874 app screen. Taller screens crop from the top. */
export function PhoneFrame({ src, alt, sizes = "320px", priority, className = "" }: PhoneFrameProps) {
  return (
    <div className={`rounded-[13%/6%] bg-[#0b0b0b] p-[2.6%] shadow-[0_0_0_1px_rgb(255_255_255/0.12),0_30px_60px_rgb(0_0_0/0.35)] ${className}`}>
      <div className="relative aspect-[402/874] overflow-hidden rounded-[11%/5.1%] bg-paper">
        <Image src={src} alt={alt} fill sizes={sizes} quality={SHOT_QUALITY} priority={priority} className="object-cover object-top" />
      </div>
    </div>
  );
}
