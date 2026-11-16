import type { Metadata } from "next";
import { ArticlesFaq } from "@/components/sections/articles/ArticlesFaq";
import { ArticlesHero } from "@/components/sections/articles/ArticlesHero";
import { ArticlesList } from "@/components/sections/articles/ArticlesList";
import { articlesPage } from "@/data/articles";

export const metadata: Metadata = {
  title: articlesPage.title,
  description: articlesPage.description,
};

export default function ArticlesPage() {
  return (
    <>
      <ArticlesHero />
      <ArticlesList />
      <ArticlesFaq />
    </>
  );
}
