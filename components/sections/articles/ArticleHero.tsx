import Image from "next/image";
import { articlesPage, formatDate, type Article } from "@/data/articles";
import { Reveal } from "../../ui/Reveal";
import { noOrphan } from "@/lib/text";

/** Cover image with the title card overlapping its lower edge. */
export function ArticleHero({ article }: { article: Article }) {
  return (
    <header className="bg-paper px-(--frame) pt-[102px] pb-(--frame)">
      <div className="relative flex min-h-[110svh] flex-col items-center justify-end px-3 pt-[190px] lg:px-0">
        <Reveal onLoad className="absolute inset-x-0 top-0 h-[70svh] overflow-hidden rounded-2xl bg-surface lg:h-[80svh]">
          <Image src={article.image} alt="" fill priority sizes="100vw" className="object-cover" />
        </Reveal>
        <Reveal
          onLoad
          delay={0.2}
          className="relative z-[2] flex w-full max-w-[991px] flex-col gap-[30px] rounded-4xl bg-paper px-5 pt-[30px] pb-10 shadow-[inset_0_0_0_1px_rgb(26_26_26/0.06)] lg:px-10 lg:pt-[50px]"
        >
          <div className="flex flex-col gap-5">
            <h1 className="text-h2 font-medium max-md:text-[clamp(1.125rem,6.9vw-0.275rem,2.1875rem)]">{noOrphan(article.title)}</h1>
            <p className="max-w-[540px] tracking-normal text-ink/80">{article.excerpt}</p>
          </div>
          <dl className="flex gap-[30px]">
            <div className="flex flex-col gap-1.5">
              <dt className="font-mono text-tag text-ink/60 uppercase">{articlesPage.authorLabel}</dt>
              <dd className="flex items-center gap-2.5 text-small leading-[1.4]">
                {article.authorPhoto && (
                  <span className="relative size-9 shrink-0 overflow-hidden rounded-full bg-ink/10">
                    <Image
                      src={article.authorPhoto}
                      alt=""
                      fill
                      sizes="36px"
                      className="object-cover object-[50%_12%]"
                    />
                  </span>
                )}
                <span className="flex flex-col">
                  {article.author}
                  {article.authorRole && <span className="text-caption font-light text-ink/60">{article.authorRole}</span>}
                </span>
              </dd>
            </div>
            <div className="flex flex-col gap-1.5">
              <dt className="font-mono text-tag text-ink/60 uppercase">{articlesPage.publishedLabel}</dt>
              <dd className="text-small leading-[1.4]">
                <time dateTime={article.date}>{formatDate(article.date)}</time>
              </dd>
            </div>
          </dl>
        </Reveal>
      </div>
    </header>
  );
}
