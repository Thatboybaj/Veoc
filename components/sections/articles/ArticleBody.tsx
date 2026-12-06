import type { Article, ArticleBlock, Inline } from "@/data/articles";
import { Reveal } from "../../ui/Reveal";
import { noOrphan } from "@/lib/text";

function Rich({ content }: { content: Inline[] }) {
  return (
    <>
      {content.map((run, i) =>
        typeof run === "string" ? (
          run
        ) : "strong" in run ? (
          <strong key={i} className="font-normal">
            {run.strong}
          </strong>
        ) : (
          <em key={i}>{run.em}</em>
        ),
      )}
    </>
  );
}

/** Reading measure: ~70 characters per line */
const measure = "max-w-[36em]";

function Block({ block, prev }: { block: ArticleBlock; prev?: ArticleBlock }) {
  const afterHeading = prev?.type === "h2" || prev?.type === "h3";
  switch (block.type) {
    case "h2":
      return <h2 className="mt-10 text-[1.625rem] leading-[1.4] font-medium tracking-[-0.01em] lg:text-h3">{noOrphan(block.text)}</h2>;
    case "h3":
      return <h3 className="mt-10 text-h4 font-medium">{block.text}</h3>;
    case "p":
      return (
        <p className={`${measure} mt-5 text-body font-light`}>
          <Rich content={block.content} />
        </p>
      );
    default: {
      const List = block.type;
      return (
        <List
          className={`${measure} ${afterHeading ? "mt-5" : ""} pl-[19px] text-body font-light ${block.type === "ul" ? "list-disc" : "list-decimal"}`}
        >
          {block.items.map((item, i) => (
            <li key={i}>
              <Rich content={item} />
            </li>
          ))}
        </List>
      );
    }
  }
}

export function ArticleBody({ article }: { article: Article }) {
  return (
    <div className="bg-paper">
      <div className="mx-auto flex max-w-[1008px] flex-col px-[30px] pt-10 lg:px-10">
        <Reveal onLoad delay={0.3}>
          <p className={`${measure} text-body font-light text-ink/80`}>{article.intro}</p>
        </Reveal>
        <Reveal>
          <p className="mt-10 text-h2 font-light text-pretty text-ink/80">{article.pullQuote}</p>
        </Reveal>
        {article.body.map((block, i) => (
          <Block key={i} block={block} prev={article.body[i - 1]} />
        ))}
      </div>
    </div>
  );
}
