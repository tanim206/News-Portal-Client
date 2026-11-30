import Link from "next/link";

import SmallArticleCard from "@/components/modules/public/article/small-article-card";
import type { IArticle } from "@/types";

interface Props {
  title?: string;
  subtitle?: string;
  articles: IArticle[];
  isLoading?: boolean;
  viewAllHref?: string;
  viewAllLabel?: string;
}

/**
 * "আরও পড়ুন" cross-category news grid.
 * Used below category listings and at the end of an article detail page
 * so visitors never hit a dead end.
 */
export default function MoreNewsSection({
  title = "আরও পড়ুন",
  subtitle,
  articles,
  isLoading = false,
  viewAllHref = "/latest",
  viewAllLabel = "সব সংবাদ দেখুন",
}: Props) {
  if (isLoading && articles.length === 0) {
    return (
      <section className="mt-10">
        <div className="mb-5 h-8 w-40 animate-pulse bg-gray-100" />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="h-64 animate-pulse bg-gray-100" />
          ))}
        </div>
      </section>
    );
  }

  if (articles.length === 0) return null;

  return (
    <section className="mt-10 border-t border-gray-200 pt-8">
      <div className="mb-5 flex items-end justify-between gap-4 border-b-2 border-[#176B45] pb-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#176B45]">
            Explore More
          </p>

          <h2 className="mt-1 text-xl font-bold text-gray-900 md:text-2xl">
            {title}
          </h2>

          {subtitle && (
            <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
          )}
        </div>

        <Link
          href={viewAllHref}
          className="shrink-0 rounded-md border border-[#176B45] px-3.5 py-2 text-xs font-bold text-[#176B45] transition hover:bg-[#176B45] hover:text-white"
        >
          {viewAllLabel}
        </Link>
      </div>

      <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <SmallArticleCard key={article.articleId} article={article} />
        ))}
      </div>
    </section>
  );
}
