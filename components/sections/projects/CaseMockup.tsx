import type { Project } from "@/data/projects";
import { SHOT_QUALITY } from "@/lib/image";
import { MockupPlayer } from "../../ui/MockupPlayer";
import { Pic } from "../../ui/Pic";
import { Reveal } from "../../ui/Reveal";

/** Both stages share one `sizes`, so the still is downloaded once. */
const SIZES = "100vw";

/**
 * Device mockup straight after the hero: the still at full width, then the video on its
 * own tinted stage. They are stacked, never side by side, because some clips end on
 * nearly the same shot as the still. Renders nothing for projects without a mockup.
 */
export function CaseMockup({ project }: { project: Project }) {
  const { mockup } = project;
  if (!mockup) return null;

  return (
    <section
      aria-label={`${project.client} mockups`}
      className="flex flex-col gap-2.5 bg-paper px-(--frame) pb-(--frame)"
    >
      <Reveal>
        <Pic
          src={mockup.still}
          alt={mockup.alt}
          sizes={SIZES}
          quality={SHOT_QUALITY}
          className={`aspect-[4/3] rounded-2xl ${mockup.tone === "dark" ? "bg-ink" : "bg-surface"}`}
        />
      </Reveal>
      {mockup.extras?.map((extra) => (
        <Reveal key={extra.src}>
          <Pic
            src={extra.src}
            alt={extra.alt}
            sizes={SIZES}
            quality={SHOT_QUALITY}
            className={`aspect-[4/3] rounded-2xl ${mockup.tone === "dark" ? "bg-ink" : "bg-surface"}`}
          />
        </Reveal>
      ))}
      {mockup.video && (
        // Without JavaScript the video cannot start, and its poster would repeat the still.
        <Reveal className="rounded-2xl bg-(--case-tint) p-2.5 md:p-10 lg:px-[10%] lg:py-20 noscript:hidden">
          <MockupPlayer
            still={mockup.still}
            video={mockup.video}
            label={`${project.client} mockup video`}
            sizes={SIZES}
          />
        </Reveal>
      )}
    </section>
  );
}
