import Image from "next/image";
import Link from "next/link";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";
import type { Article } from "@/data/articles";

/** Image + text tile. `flip` puts the text above the image (middle column in the reference). */
export function ArticleCard({ article, flip = false }: { article: Article; flip?: boolean }) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className={`group flex gap-5 rounded-2xl ${flip ? "flex-col lg:flex-col-reverse" : "flex-col"}`}
    >
      <div className="relative h-[260px] overflow-hidden rounded-2xl">
        <Image
          src={article.image}
          alt=""
          fill
          sizes="(min-width: 1200px) 432px, 100vw"
          className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-105"
        />
      </div>
      <div className="flex min-h-[370px] flex-col justify-between gap-10 rounded-2xl bg-surface-strong px-6 pt-10 pb-6">
        <div className="flex flex-col gap-[22px]">
          <div className="flex flex-col gap-4">
            <p className="font-mono text-label font-light uppercase">{article.category}</p>
            <h3 className="max-w-[350px] text-[1.25rem] leading-[1.4] tracking-[-0.02em]">{article.title}</h3>
          </div>
          <p className="max-w-[380px] text-small font-light">{article.excerpt}</p>
        </div>
        <div className="flex items-center justify-between">
          <p className="flex flex-col gap-1.5">
            <span className="text-small leading-[1.4]">Written by</span>
            <span className="text-caption font-light">{article.author}</span>
          </p>
          <span className="flex size-[49px] items-center justify-center rounded-full bg-ink text-paper transition-transform duration-300 ease-out-soft group-hover:rotate-45">
            <ArrowUpRightIcon aria-hidden size={18} />
          </span>
        </div>
      </div>
    </Link>
  );
}
