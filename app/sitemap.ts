import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";
import { policies } from "@/data/policies";
import { projects } from "@/data/projects";
import { absoluteUrl } from "@/lib/seo";

const pages = ["/", "/services", "/project", "/audit", "/about", "/articles", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages.map((path) => ({ url: absoluteUrl(path) })),
    ...projects.map((p) => ({ url: absoluteUrl(`/project/${p.slug}`) })),
    ...articles.map((a) => ({ url: absoluteUrl(`/articles/${a.slug}`), lastModified: a.date })),
    ...policies.map((p) => ({ url: absoluteUrl(`/policies/${p.slug}`) })),
  ];
}
