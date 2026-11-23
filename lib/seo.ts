import type { Metadata } from "next";
import type { Article } from "@/data/articles";
import type { Project } from "@/data/projects";
import { site } from "@/data/site";

export const absoluteUrl = (path: string) => (path.startsWith("http") ? path : `${site.url}${path === "/" ? "" : path}`);

type PageMeta = {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
};

/** Canonical, Open Graph and Twitter tags for one page. */
export function pageMeta({ title, description, path, image = site.shareImage, type = "website" }: PageMeta): Metadata {
  const shareTitle = `${title} | ${site.name}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type, siteName: site.name, url: path, title: shareTitle, description, images: [image] },
    twitter: { card: "summary_large_image", title: shareTitle, description, images: [image] },
  };
}

/** Search title for a project: names the client and the work, which the display title may not. */
export const projectSeoTitle = (project: Project) =>
  project.kind === "playbook" ? project.title : `${project.client} ${project.category} Case Study`;

const organizationRef = { "@type": "Organization", name: site.name, url: site.url };

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  logo: absoluteUrl("/icon.svg"),
  description: site.description,
  founder: { "@type": "Person", name: site.founder.name, jobTitle: site.founder.role },
  knowsAbout: ["Design engineering", "Website conversion audits", "SEO", "Answer engine optimization", "Retention UI/UX", "Internal tools"],
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: site.url,
  publisher: { "@id": `${site.url}/#organization` },
};

export const faqLd = (items: readonly { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
});

const breadcrumbs = (trail: { name: string; path: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map((item, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export const articleLd = (article: Article) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      headline: article.title,
      description: article.excerpt,
      image: absoluteUrl(article.image),
      datePublished: article.date,
      author: organizationRef,
      publisher: organizationRef,
      mainEntityOfPage: absoluteUrl(`/articles/${article.slug}`),
    },
    breadcrumbs([
      { name: "Home", path: "/" },
      { name: "Insights", path: "/articles" },
      { name: article.title, path: `/articles/${article.slug}` },
    ]),
  ],
});

export const projectLd = (project: Project) => ({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CreativeWork",
      name: projectSeoTitle(project),
      headline: project.title,
      description: project.summary,
      genre: project.category,
      image: absoluteUrl(project.image),
      creator: organizationRef,
      url: absoluteUrl(`/project/${project.slug}`),
    },
    breadcrumbs([
      { name: "Home", path: "/" },
      { name: "Work", path: "/project" },
      { name: project.client, path: `/project/${project.slug}` },
    ]),
  ],
});
