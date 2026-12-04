"use client";

import { useGetSameCategoryRelatedArticles } from "@/hooks/article.hook";
import type { IArticle } from "@/types";
import Link from "next/link";

interface RelatedArticlesByCategoryProps {
  articleId: string;
}

export function RelatedArticlesByCategory({
  articleId,
}: RelatedArticlesByCategoryProps) {
  const { data: relatedData, isLoading: relatedIsLoading } =
    useGetSameCategoryRelatedArticles(articleId, 3);

  if (!articleId) return null;

  const relatedArticles = relatedData ?? [];

  return (
    <section className="mt-8 ">
      {/* Section Header */}
      <div className="mb-5 flex items-end justify-between border-b-2 border-[#176B45]">
        <div className="relative flex flex-col">
          <h3 className="relative bg-[#176B45] px-4 py-2 text-lg font-bold text-white sm:text-xl">
            আরও খবর পড়ুন
            <span className="absolute right-0 top-0 h-full w-[10px] translate-x-full bg-[#F5C542]" />
          </h3>
        </div>

        <Link
          href="/latest"
          className="mb-3 flex items-center gap-1 text-sm font-semibold text-[#176B45] transition-colors hover:text-[#104B34]"
        >
          আরও
          <span className="text-lg">›</span>
        </Link>
      </div>

      {/* Loading State */}
      {relatedIsLoading && !relatedArticles.length && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="animate-pulse border border-gray-200 bg-white p-3"
            >
              <div className="h-32 rounded-md bg-gray-200" />
              <div className="mt-3 h-4 w-full rounded bg-gray-200" />
              <div className="mt-2 h-3 w-2/3 rounded bg-gray-100" />
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!relatedIsLoading && relatedArticles.length === 0 && (
        <div className="rounded-lg border border-dashed border-gray-300 bg-white px-4 py-8 text-center">
          <p className="text-sm text-gray-500">
            এই ক্যাটাগরিতে এখনো অন্য কোনো প্রকাশিত খবর নেই।
          </p>
        </div>
      )}

      {/* Related Articles */}
      {relatedArticles.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {relatedArticles.map((article: IArticle) => (
            <Link
              key={article.articleId}
              href={`/article/${article.articleId}`}
              className="group flex min-w-0 flex-col overflow-hidden border border-gray-200/80 bg-white p-2.5 transition-all duration-200 "
            >
              {/* Thumbnail */}
              {article.thumbnail ? (
                <div className="relative aspect-[16/9] w-full overflow-hidden bg-gray-100">
                  <img
                    src={article.thumbnail}
                    alt={article.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div className="flex aspect-[16/9] w-full items-center justify-center rounded-md bg-gray-100">
                  <span className="text-xs text-gray-400">No Image</span>
                </div>
              )}

              {/* Article Title */}
              <div className="flex flex-1 flex-col pt-3">
                <p className="line-clamp-2 leading-6 text-gray-800 transition-colors group-hover:text-[#176B45]">
                  {article.title}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
