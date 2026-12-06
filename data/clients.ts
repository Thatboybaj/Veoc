import { media } from "./site";

export type Client = {
  /** Matches the case study at /project/[slug] */
  slug: string;
  name: string;
  category: string;
  /** White, transparent, trimmed mark. Natural size in pixels. */
  logo: { src: string; width: number; height: number };
};

const client = (slug: string, name: string, category: string, width: number, height: number): Client => ({
  slug,
  name,
  category,
  logo: { src: media(`logos/${slug}.webp`), width, height },
});

/** Real companies from the case studies. */
export const clients: Client[] = [
  client("certin", "Certin", "Website Design", 696, 168),
  client("circle", "Circle", "Website Design", 276, 100),
  client("scaleon", "Scaleon", "Product Design", 893, 133),
  client("tatizo", "Tatizo", "Product Design", 800, 183),
  client("valued-logic", "Valued Logic", "Product Design", 687, 141),
  client("letdem", "LetDem", "Mobile App Design", 371, 81),
  client("greatiby", "GreatIBY", "Mobile App Design", 652, 816),
  client("pepped", "Pepped AI", "Website Design", 900, 162),
  client("qypher", "Qypher", "Website Design", 840, 203),
  client("dot", "Dot", "Website Design", 252, 261),
  client("afritana", "Afritana", "Mobile App Design", 445, 367),
  client("pipsherpa", "PipSherpa", "Website Design", 483, 96),
  client("gasleet", "Gasleet", "Mobile App Design", 344, 120),
  client("billboxx", "Billboxx", "Website Design", 696, 149),
];
