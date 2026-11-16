import type { ProjectImage } from "@/data/projects";
import { Pic } from "../../ui/Pic";
import { Reveal } from "../../ui/Reveal";

const tile = "aspect-[675/584] rounded-2xl bg-surface";
const wide = "aspect-[350/303] rounded-2xl bg-surface lg:aspect-[7/3]";

type GalleryProps = {
  images: ProjectImage[];
  /** `pair` = two tiles side by side, `wide` = one full-width image, `stack` = a pair with a wide image below */
  layout: "pair" | "wide" | "stack";
};

export function ProjectGallery({ images, layout }: GalleryProps) {
  const pair = layout === "wide" ? [] : images.slice(0, 2);
  const rest = layout === "wide" ? images.slice(0, 1) : layout === "stack" ? images.slice(2, 3) : [];
  return (
    <div className="flex w-full flex-col gap-2.5">
      {pair.length > 0 && (
        <div className="grid gap-2.5 lg:grid-cols-2">
          {pair.map((image, i) => (
            <Reveal key={image.src} delay={i * 0.1}>
              <Pic src={image.src} alt={image.alt} sizes="(min-width: 1200px) 50vw, 100vw" className={tile} />
            </Reveal>
          ))}
        </div>
      )}
      {rest.map((image) => (
        <Reveal key={image.src}>
          <Pic src={image.src} alt={image.alt} sizes="100vw" className={wide} />
        </Reveal>
      ))}
    </div>
  );
}
