import type { Metadata } from "next";
import { ArticlesFaq } from "@/components/sections/articles/ArticlesFaq";
import { ArticlesHero } from "@/components/sections/articles/ArticlesHero";
import { ArticlesList } from "@/components/sections/articles/ArticlesList";
import { articlesPage } from "@/data/articles";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: articlesPage.title,
  description: articlesPage.description,
  path: "/articles",
});

export default function ArticlesPage() {
  return (
    <>
      <ArticlesHero />
      <ArticlesList />
      <ArticlesFaq />
    </>
  );
}
