import { cases } from "./cases";
import { playbooks } from "./cases/playbooks";
import type { Project } from "./cases/types";
import { media } from "./site";

export type * from "./cases/types";
export { cases, playbooks };

/** Copy for the projects index and the shared parts of the detail template. */
export const projectsPage = {
  title: "Our Works",
  description:
    "How Veoc Tech engagements run: website audits, SEO and AEO programs, retention UI/UX, internal tools and product launch rollouts for software companies.",
  hero: media("0jQkflIbESW6vSDWyZnlBEqzAo.jpg"),
  resultsHeading: "Scope",
  highlightsHeading: "How we work",
  moreTitle: "More Work",
};

/** Every routable project: drives static params and slug lookup. */
export const projects: Project[] = [...cases, ...playbooks];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/**
 * The home "Works" grid and "More Work" cards: real client work across product, mobile
 * and website. Every entry has a branded cover, so the cards read without hover.
 */
export const featuredProjects: Project[] = ["scaleon", "tatizo", "afritana", "pipsherpa", "valued-logic", "dot"].flatMap(
  (slug) => getProject(slug) ?? [],
);

/** Cards under “More Work”: the first three, leaving out the page you are on. */
export const moreProjects = (current?: string) =>
  featuredProjects.filter((p) => p.slug !== current).slice(0, 3);
