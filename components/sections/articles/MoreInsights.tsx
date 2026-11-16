import { articlesPage, moreArticles } from "@/data/articles";
import { GiantTicker } from "../../ui/Ticker";
import { ArticleGrid } from "./ArticleGrid";

export function MoreInsights({ slug }: { slug: string }) {
  return (
    <section className="rounded-b-2xl bg-paper pb-[120px] lg:pb-[180px]">
      <div className="pt-[120px] pb-[30px] lg:pt-[180px]">
        <GiantTicker title={articlesPage.moreTitle} />
      </div>
      <ArticleGrid items={moreArticles(slug)} />
    </section>
  );
}
