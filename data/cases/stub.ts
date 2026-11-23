import { media } from "../site";
import type { CaseKind, Project } from "./types";

/** Neutral image used until a case worker exports real screens. `casecheck` fails on it. */
export const placeholderImage = media("cases/placeholder.webp");

/**
 * The legacy template's required fields, left empty. Case files using the website,
 * mobile or product template spread this so they only write what their template shows.
 */
export const legacyBlank = (image: string) => ({
  metrics: [],
  quote: { text: "", author: "Veoc Tech", role: "Design Engineering" },
  challenge: "",
  gallery: [],
  approach: [],
  feature: { src: image, alt: "" },
  highlights: [],
  outcome: { statement: "", body: "" },
  closing: [],
});

type StubInput = {
  slug: string;
  client: string;
  title: string;
  category: string;
  kind: CaseKind;
  summary: string;
  role: string;
  liveUrl?: string;
  glow?: string;
};

/** A compiling placeholder case. Workers replace the whole call with a real `Project`. */
export const caseStub = ({ glow = "#1a1a1a", ...input }: StubInput): Project => ({
  ...input,
  image: placeholderImage,
  cover: { src: placeholderImage, alt: `${input.client} cover placeholder`, tone: "dark", glow },
  stats: [],
  meta: [
    { label: "Client", value: input.client },
    { label: "Role", value: input.role },
  ],
  ...legacyBlank(placeholderImage),
});
