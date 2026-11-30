import Link from "next/link";

import type { IArticle } from "@/types";

interface Props {
  article: IArticle;
}

/**
 * Horizontal card (thumbnail + headline + excerpt + date).
 * Used in the stacked column beside the lead article and in side lists.
 */
export default function ListArticleCard({ article }: Props) {
  return (
    <article className="group h-full w-full">
      <Link
        href={`/article/${article.articleId}`}
        className="flex h-full gap-3 p-3 transition-colors hover:bg-[#F5F8F5] sm:gap-4 sm:p-4"
      >
        <div className="relative h-[74px] w-[104px] shrink-0 overflow-hidden rounded-md bg-gray-100 sm:h-[84px] sm:w-[132px]">
          <img
            src={article.thumbnail}
            alt={article.title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />

          {Boolean(article.isBreaking) && (
            <span className="absolute left-1.5 top-1.5 rounded-sm bg-red-600 px-1.5 py-0.5 text-[9px] font-bold uppercase text-white">
              ব্রেকিং
            </span>
          )}

          {Boolean(article.videoUrl) && (
            <span className="absolute bottom-1.5 right-1.5 rounded-sm bg-black/70 px-1.5 py-0.5 text-[9px] font-bold text-white">
              ভিডিও
            </span>
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <span className="text-[11px] font-bold uppercase tracking-wide text-[#176B45]">
            {article.category?.name ?? "সংবাদ"}
          </span>

          <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-6 text-gray-900 transition-colors group-hover:text-[#176B45] sm:text-[15px]">
            {article.title}
          </h3>

          <p className="mt-1 line-clamp-2 hidden text-xs leading-5 text-gray-500 sm:block">
            {article.excerpt}
          </p>

          <time
            dateTime={article.createdAt}
            className="mt-auto pt-2 text-[11px] text-gray-500"
          >
            {new Date(article.createdAt).toLocaleDateString("bn-BD", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </time>
        </div>
      </Link>
    </article>
  );
}
