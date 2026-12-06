import { media } from "./site";

export type CaseMockup = {
  /** 2880x2160 webp */
  still: string;
  alt: string;
  tone: "light" | "dark";
  /** object-position for cropped slots, applied to the still and the video alike */
  focus?: string;
  video?: { hevc: string; h264: string; preview: string };
  /** More mockup stills shown on the case page after the first one (2880x2160 webp). */
  extras?: { src: string; alt: string }[];
};

/** A still-only mockup made in ls.graphics: `still.webp` plus optional `still-2.webp`. */
const stills = (slug: string, extraAlt?: string) => ({
  still: media(`mockups/${slug}/still.webp`),
  ...(extraAlt && { extras: [{ src: media(`mockups/${slug}/still-2.webp`), alt: extraAlt }] }),
});

const files = (slug: string) => {
  const file = (name: string) => media(`mockups/${slug}/${name}`);
  return {
    still: file("still.webp"),
    video: { hevc: file("video-hevc.mp4"), h264: file("video.mp4"), preview: file("preview.mp4") },
  };
};

/**
 * Device mockups by project slug. `data/cases/index.ts` makes the still the project's
 * cover and preview image. Remove `video` from an entry to show its still only.
 */
export const mockups: Partial<Record<string, CaseMockup>> = {
  scaleon: {
    ...files("scaleon"),
    alt: "Scaleon login screen on a laptop standing on a grey stone podium",
    tone: "light",
    focus: "35% 45%",
  },
  certin: {
    ...files("certin"),
    alt: "Certin contact page on a laptop against a spotlit wall",
    tone: "dark",
    focus: "50% 60%",
  },
  letdem: {
    ...files("letdem"),
    alt: "LetDem turn-by-turn navigation on a phone standing on a round wooden table",
    tone: "dark",
    focus: "50% 60%",
  },
  circle: {
    ...files("circle"),
    alt: "Circle campaigns page on a laptop",
    tone: "dark",
    focus: "50% 25%",
  },
  tatizo: {
    ...files("tatizo"),
    alt: "Tatizo business analytics on a laptop resting on an orange leather chair",
    tone: "dark",
    focus: "45% 51%",
  },
  "valued-logic": {
    ...files("valued-logic"),
    alt: "Valued Logic dashboard on a desktop display on a wooden desk",
    tone: "dark",
    focus: "50% 65%",
  },
  greatiby: {
    ...files("greatiby"),
    alt: "GreatIBY wallet home screen on a phone lying on a chair arm",
    tone: "dark",
    focus: "70% 90%",
  },
  gasleet: {
    ...stills("gasleet", "Gasleet onboarding screen, Real-Time Tracking, on a tilted iPhone against a deep teal backdrop"),
    alt: "Gasleet home screen with the real-time gas level gauge on an iPhone, beside the back of a second iPhone, on a deep teal backdrop",
    tone: "dark",
    focus: "50% 50%",
  },
  billboxx: {
    ...stills("billboxx", "Billboxx mobile Home and Cards pages on two iPhones against a light grey backdrop"),
    alt: "Billboxx home page, Pay and Get Paid on Time, Every time, on an open MacBook Pro resting above a closed one",
    tone: "light",
    focus: "50% 40%",
  },
};
