import Image from "next/image";
import Link from "next/link";
import { placeholderImage } from "@/data/cases/stub";
import type { Project } from "@/data/projects";
import { SHOT_QUALITY } from "@/lib/image";
import { MockupVideo } from "../../ui/MockupVideo";

export type WorkTileProps = {
  project: Project;
  priority?: boolean;
  className?: string;
  /** Responsive `sizes` for the cover; the mosaic passes the tile's real column width. */
  sizes?: string;
};

/** Timing measured on the reference tile: 0.4s for both the image scale and the glow. */
const hoverTiming = "duration-400 ease-[cubic-bezier(0,0,0.4,0.97)] motion-reduce:transition-none";

/** Right arrow turned -45deg, as on the reference link button. */
export function TileArrow({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`flex shrink-0 items-center justify-center rounded-full ${className}`}>
      <svg width="20" height="14" viewBox="0 0 20 14" fill="none" className="-rotate-45">
        <path d="M0 7h18.5M12.5 1l6 6-6 6" stroke="currentColor" strokeWidth="1.3" />
      </svg>
    </span>
  );
}

/**
 * Works mosaic tile. Desktop: 520px cover with the title on a floating paper bar, so it
 * holds contrast over any cover. Below 1200px: 4:3 image with the title underneath.
 */
export function WorkTile({
  project,
  priority,
  className = "",
  sizes = "(min-width: 1200px) 60vw, 100vw",
}: WorkTileProps) {
  const cover = project.cover;
  const src = cover?.src ?? project.image;
  const isPlaceholder = src === placeholderImage;
  const isDark = (cover?.tone ?? "dark") === "dark";

  return (
    <Link
      href={`/project/${project.slug}`}
      data-cursor="View case"
      className={`group relative block lg:h-[520px] lg:overflow-hidden lg:rounded-[33px] ${className}`}
    >
      <div
        className={`relative aspect-[4/3] overflow-hidden rounded-md lg:absolute lg:inset-0 lg:aspect-auto lg:rounded-none ${
          isDark && !isPlaceholder ? "bg-ink" : "bg-surface"
        }`}
      >
        {isPlaceholder ? (
          // Cover not exported yet: a quiet client wordmark instead of a grey image.
          <span
            aria-hidden
            className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-6 text-center font-display text-[clamp(2rem,4vw,3.5rem)] font-normal tracking-[-0.02em] text-ink/60 lg:top-[41%]"
          >
            {project.client}
          </span>
        ) : (
          <div
            className={`absolute inset-0 transition-[scale] motion-reduce:!scale-100 lg:group-hover:scale-105 lg:group-focus-visible:scale-105 ${hoverTiming}`}
          >
            {project.mockup ? (
              <MockupVideo mockup={project.mockup} priority={priority} sizes={sizes} />
            ) : (
              <Image
                src={src}
                alt={cover?.alt ?? `${project.client} project cover`}
                fill
                priority={priority}
                sizes={sizes}
                quality={SHOT_QUALITY}
                className="object-cover object-top"
              />
            )}
          </div>
        )}
        <TileArrow className="absolute top-[5px] right-[5px] size-10 bg-paper text-ink lg:hidden" />
      </div>

      {/* Accent glow rising behind the bar on hover. Static for reduced motion. */}
      {cover?.glow && (
        <span
          aria-hidden
          style={{ backgroundColor: cover.glow }}
          className={`pointer-events-none absolute inset-x-0 bottom-0 hidden h-[40%] translate-y-full rounded-[20%] opacity-0 blur-[90px] transition-[translate,opacity] motion-reduce:translate-y-[30%] lg:block lg:group-hover:translate-y-[30%] lg:group-hover:opacity-100 lg:group-focus-visible:translate-y-[30%] lg:group-focus-visible:opacity-100 ${hoverTiming}`}
        />
      )}

      <div className="pt-[29px] lg:absolute lg:inset-x-2.5 lg:bottom-2.5 lg:flex lg:h-[90px] lg:items-center lg:justify-between lg:rounded-[30px] lg:bg-paper lg:py-[19px] lg:pr-[19px] lg:pl-[35px]">
        <div className="min-w-0 lg:pr-[15px]">
          <h2 className="text-[1.0625rem] leading-[1.2] font-semibold tracking-[-0.01em] text-ink lg:text-[1.125rem]">
            {project.title}
          </h2>
          <p className="mt-1 case-label text-ink/65">{project.category}</p>
        </div>
        <TileArrow className="hidden size-[52px] bg-surface-strong text-ink lg:flex" />
      </div>
    </Link>
  );
}
