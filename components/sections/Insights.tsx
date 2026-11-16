import { articles } from "@/data/articles";
import { insights } from "@/data/home";
import { ArticleCard } from "../ui/ArticleCard";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";
import { GiantTicker } from "../ui/Ticker";

export function Insights() {
  return (
    <div className="flex flex-col gap-[50px] pb-[30px]">
      <div className="-mx-(--gutter) [&_svg]:text-paper">
        <GiantTicker title={insights.title} />
      </div>
      <Reveal className="flex flex-col items-start gap-[34px] lg:ml-[50%]">
        <p className="max-w-[450px] text-body font-light">{insights.body}</p>
        <Button href={insights.cta.href}>{insights.cta.label}</Button>
      </Reveal>
      <ul className="grid gap-5 lg:grid-cols-3">
        {articles.slice(0, 3).map((article, i) => (
          <Reveal as="li" key={article.slug} delay={i * 0.1}>
            <ArticleCard article={article} flip={i === 1} />
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
