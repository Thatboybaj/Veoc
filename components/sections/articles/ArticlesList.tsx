import { articles } from "@/data/articles";
import { ArticleGrid } from "./ArticleGrid";

export function ArticlesList() {
  return (
    <section className="bg-paper pt-2.5 pb-[140px] lg:pb-[180px]">
      <ArticleGrid items={articles} />
    </section>
  );
}
