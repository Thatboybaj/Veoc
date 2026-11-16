import type { Article } from "@/data/articles";
import { ArticleCard } from "../../ui/ArticleCard";
import { Reveal } from "../../ui/Reveal";

/** Three-up grid of article tiles; the middle column is flipped (text above image). */
export function ArticleGrid({ items }: { items: Article[] }) {
  return (
    <ul className="grid gap-5 px-gutter lg:grid-cols-3">
      {items.map((article, i) => (
        <Reveal as="li" key={article.slug} delay={(i % 3) * 0.1}>
          <ArticleCard article={article} flip={i % 3 === 1} />
        </Reveal>
      ))}
    </ul>
  );
}
