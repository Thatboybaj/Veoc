import type { CaseMockup } from "../mockups";

export type CaseKind = "website" | "mobile" | "product" | "playbook";
export type CaseImage = { src: string; alt: string };

export type CaseCover = {
  /** 1800x1160 webp */
  src: string;
  alt: string;
  /** Picks the tile title colour */
  tone: "light" | "dark";
  /** Hex for the hover glow */
  glow: string;
};

export type Retrospective = {
  /** Rendered verbatim at the top of the section */
  disclaimer: string;
  /** 2-4: what this reading is based on */
  basis: string[];
  /** body 60-110 words */
  problem: { title: string; body: string };
  /** 2-4 stakes */
  whyItMattered: { body: string; stakes: string[] };
  /** 3-5 steps */
  approach: { title: string; body: string; steps: { name: string; body: string }[] };
  /** 3-5 */
  principles: { name: string; source?: string; application: string }[];
  /** 3-6. `evidence` must point at something visible in the shipped design or the Figma file. */
  decisions: { decision: string; rationale: string; evidence: string; image?: CaseImage }[];
  /** 2-4 */
  tradeoffs: { chose: string; over: string; because: string }[];
  /** 3-5, no values */
  measureNext: { metric: string; why: string; method: string }[];
};

export type ProductCase = {
  accent: string;
  tint: string;
  deep: string;
  on: "ink" | "paper";
  logo?: { src: string; width: number; height: number };
  tagline: string;
  hero: CaseImage;
  about: { label: string; body: string };
  /** Counts taken from the file only */
  facts: { value: string; label: string }[];
  modules: { label: string; title: string; body: string; items: { name: string; body: string }[] };
  process: CaseProcess;
  flows: { label: string; title: string; body: string; steps?: string[]; desktop: CaseImage[]; mobile?: CaseImage[] }[];
  states: { label: string; title: string; body: string; items: { name: string; image: CaseImage }[] };
  system: {
    label: string;
    title: string;
    colors: { name: string; hex: string; note: string }[];
    typeFamily: string;
    typeNote: string;
    specimen?: CaseImage;
  };
  responsive: { label: string; title: string; body: string; pairs: { desktop: CaseImage; mobile: CaseImage }[] };
  closing: { title: string; body: string };
};

export type ProjectStat = { value: string; label: string };
export type ProjectImage = { src: string; alt: string };
export type ProjectMetricIcon = "scope" | "cadence" | "output" | "team";
/** Counted-up scope figure on the detail page: prefix + value + suffix, e.g. 40 + */
export type ProjectMetric = {
  icon: ProjectMetricIcon;
  prefix: string;
  value: number;
  suffix: string;
  label: string;
  body: string;
};
/** Kept as an alias: every case image has the same shape. */
export type MobileScreen = CaseImage;
export type MobileFlow = {
  label: string;
  title: string;
  body: string;
  /** `tint` sets the flow on the client's light tint */
  tone?: "tint";
  /** Optional numbered stage strip above the screens */
  steps?: string[];
  screens: MobileScreen[];
};
/** Stage-by-stage process board, shared by the app and website case study templates. */
export type CaseProcess = {
  label: string;
  title: string;
  body: string;
  stages: { name: string; items: string[] }[];
};
/**
 * Content for the website case study template. To add a new website project,
 * give it a `website` object: the page picks this template automatically.
 */
export type WebsiteCase = {
  accent: string;
  tint: string;
  deep: string;
  logo: { src: string; width: number; height: number };
  url: string;
  tagline: string;
  heroImage: MobileScreen;
  about: { label: string; body: string };
  showcase: MobileScreen[];
  challenge: { label: string; problem: string; solution: string };
  process: CaseProcess;
  concepts: { label: string; title: string; body: string; image: MobileScreen };
  sections: { label: string; title: string; body: string; images: MobileScreen[] }[];
  statement: { text: string; cta: string; href: string };
  system: {
    label: string;
    title: string;
    colors: { name: string; hex: string; note: string }[];
    typeFamily: string;
    typeNote: string;
    typeSpecimen: MobileScreen;
  };
  delivered: { label: string; title: string; items: { value: string; label: string; body: string }[] };
  disclaimer?: string;
};
/** Content for the mobile app case study template. */
export type MobileCase = {
  accent: string;
  tint: string;
  logo: string;
  heroScreens: MobileScreen[];
  scope: { title: string; body: string };
  overview: MobileScreen[];
  problem: { label: string; title: string; body: string };
  process: CaseProcess;
  research: {
    label: string;
    title: string;
    body: string;
    /** Shown with the personas, e.g. "Working assumptions, not interview findings" */
    note?: string;
    personas: { name: string; role: string; background: string; goals: string[]; frictions: string[] }[];
    insights: { finding: string; decision: string }[];
  };
  appFlow: {
    label: string;
    title: string;
    body: string;
    entry: string[];
    lanes: { name: string; steps: string[] }[];
    hub: { title: string; body: string };
    outcomes: { title: string; body: string }[];
  };
  brand: { label: string; title: string; body: string };
  pillars: { label: string; title: string; items: { title: string; body: string }[] };
  system: {
    colorsLabel: string;
    colorsTitle: string;
    colorsBody: string;
    colors: { name: string; hex: string }[];
    typeLabel: string;
    typeFamily: string;
    typeWeights: string;
    typeBody: string;
    typeSpecimen: MobileScreen;
  };
  flows: MobileFlow[];
  closing: { title: string; body: string };
};
export type Project = {
  slug: string;
  /** Anonymised client type, e.g. “B2B SaaS, Series A”. Shown where a client logo would sit. */
  client: string;
  title: string;
  /** Service type */
  category: string;
  /** Optional white logo, 512 × 154. Unused while engagements are anonymised. */
  logo?: string;
  image: string;
  /** Short scope figures shown on the cards */
  stats: ProjectStat[];
  /** One-line description under the detail-page title */
  summary: string;
  /** Industry / timeline / platform / engagement */
  meta: { label: string; value: string; href?: string }[];
  /** Scope, cadence and deliverables. Not outcomes. */
  metrics: ProjectMetric[];
  /** A Veoc Tech working principle for this engagement type, not a client testimonial */
  quote: { text: string; author: string; role: string };
  challenge: string;
  /** Two square-ish tiles followed by one wide image */
  gallery: ProjectImage[];
  /** Two columns of body copy */
  approach: string[];
  feature: ProjectImage;
  highlights: string[];
  outcome: { statement: string; body: string };
  closing: ProjectImage[];
  /** The cover already shows the client's brand, so the text label is hidden over it */
  coverShowsBrand?: boolean;
  /** When set, the page uses the mobile app case study template */
  mobile?: MobileCase;
  /** When set, the page uses the website case study template */
  website?: WebsiteCase;
  /** When set, the page uses the desktop product case study template */
  product?: ProductCase;
  /** Which template family this entry belongs to */
  kind: CaseKind;
  /** Tile image for the works mosaic. Falls back to `image` when absent. */
  cover?: CaseCover;
  /** Set from `data/mockups.ts` by `data/cases/index.ts`, never in a case file */
  mockup?: CaseMockup;
  retrospective?: Retrospective;
  /** Veoc's role on the project, e.g. "UI/UX design" */
  role?: string;
  liveUrl?: string;
};
