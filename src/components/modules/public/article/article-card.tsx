import Link from "next/link";

import type { IArticle } from "@/types";

interface ArticleCardProps {
  article: IArticle;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="group overflow-hidden border border-gray-100 bg-white transition">
      <Link href={`/article/${article.articleId}`}>
        <div className="relative aspect-video overflow-hidden bg-gray-100">
          <img
            src={article.thumbnail}
            alt={article.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />

          {article.isBreaking && (
            <span className="absolute left-3 top-3 rounded bg-red-600 px-2 py-1 text-[10px] font-bold text-white">
              ব্রেকিং
            </span>
          )}
        </div>

        <div className="p-4">
          <div className="mb-2 flex items-center gap-2 text-xs text-[#d81916]">
            <span className="font-semibold">{article.category?.name}</span>
          </div>

          <h2 className="line-clamp-2 text-base font-bold leading-7 text-gray-900 transition group-hover:text-[#176B45]">
            {article.title}
          </h2>


          {article.createdAt && (
            <time
              dateTime={article.createdAt}
              className="mt-3 block text-sm text-gray-600"
            >
              {new Date(article.createdAt).toLocaleDateString("bn-BD", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </time>
          )}
        </div>
      </Link>
    </article>
  );
}
