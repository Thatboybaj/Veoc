import Image from "next/image";

type PicProps = {
  src: string;
  alt: string;
  /** `sizes` attribute — required so the right file is fetched */
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fit?: "cover" | "contain";
};

/**
 * Image that fills a sized wrapper (the wrapper owns width/height or
 * aspect-ratio, so there is no layout shift). Lazy unless `priority`.
 */
export function Pic({ src, alt, sizes, className = "", imgClassName = "", priority, fit = "cover" }: PicProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={`${fit === "cover" ? "object-cover" : "object-contain"} ${imgClassName}`}
      />
    </div>
  );
}
