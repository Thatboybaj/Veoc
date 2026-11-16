import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/sections/articles/ArticleBody";
import { ArticleHero } from "@/components/sections/articles/ArticleHero";
import { MoreInsights } from "@/components/sections/articles/MoreInsights";
import { articles, getArticle } from "@/data/articles";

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
  return {
    title: article.title,
    description: article.excerpt,
    authors: [{ name: article.author }],
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      publishedTime: article.date,
      images: [article.image],
    },
  };
}

export default async function ArticlePage({ params }: PageProps<"/articles/[slug]">) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <>
      <article>
        <ArticleHero article={article} />
        <ArticleBody article={article} />
      </article>
      <MoreInsights slug={slug} />
    </>
  );
}
