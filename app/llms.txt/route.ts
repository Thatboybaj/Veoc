import { articles } from "@/data/articles";
import { cases } from "@/data/projects";
import { site } from "@/data/site";
import { absoluteUrl, projectSeoTitle } from "@/lib/seo";

/** A plain-text map of the site for AI assistants and answer engines. */
export function GET() {
  const body = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "## Key pages",
    `- [Services](${absoluteUrl("/services")}): What the studio offers`,
    `- [Website Audit](${absoluteUrl("/audit")}): The audit engagement`,
    `- [Work](${absoluteUrl("/project")}): Case studies`,
    `- [About](${absoluteUrl("/about")}): The studio and team`,
    `- [Contact](${absoluteUrl("/contact")}): Start a project`,
    "",
    "## Case studies",
    ...cases.map((p) => `- [${projectSeoTitle(p)}](${absoluteUrl(`/project/${p.slug}`)}): ${p.summary}`),
    "",
    "## Insights",
    ...articles.map((a) => `- [${a.title}](${absoluteUrl(`/articles/${a.slug}`)}): ${a.excerpt}`),
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
