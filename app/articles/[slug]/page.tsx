import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/sections/articles/ArticleBody";
import { ArticleHero } from "@/components/sections/articles/ArticleHero";
import { MoreInsights } from "@/components/sections/articles/MoreInsights";
import { JsonLd } from "@/components/ui/JsonLd";
import { articles, getArticle } from "@/data/articles";
import { articleLd, pageMeta } from "@/lib/seo";

// The whole page is derived from the slug and every slug is prerendered below, so there is
// no slug-independent shell to show first: let navigation wait for the page (keeps real 404s).
export const instant = false;

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/articles/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  const base = pageMeta({
    title: article.seoTitle,
    description: article.excerpt,
    path: `/articles/${slug}`,
    image: article.image,
    type: "article",
  });
  return {
    ...base,
    authors: [{ name: article.author }],
    openGraph: { ...base.openGraph, type: "article", publishedTime: article.date },
  };
}

export default async function ArticlePage({ params }: PageProps<"/articles/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <>
      <JsonLd data={articleLd(article)} />
      <article>
        <ArticleHero article={article} />
        <ArticleBody article={article} />
      </article>
      <MoreInsights slug={slug} />
    </>
  );
}
