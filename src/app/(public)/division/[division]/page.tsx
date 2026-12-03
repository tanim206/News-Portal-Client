"use client";

import { use, useState } from "react";
import { useGetAllPublishedArticles } from "@/hooks/article.hook";
import LeadArticleCard from "@/components/modules/public/article/lead-article-card";
import ListArticleCard from "@/components/modules/public/article/list-article-card";
import MoreNewsSection from "@/components/modules/public/article/more-news-section";

interface Props {
  params: Promise<{
    division: string;
  }>;
}

const PAGE_LIMIT = 12;
const MAX_PAGE_BUTTONS = 5;

function getPageItems(current: number, total: number): (number | "…")[] {
  // Clamp current to valid range [1, total]
  const safeCurrent = Math.max(1, Math.min(current, total));
  const safeTotal = Math.max(1, total);

  if (safeTotal <= MAX_PAGE_BUTTONS) {
    return Array.from({ length: safeTotal }, (_, index) => index + 1);
  }

  const items: (number | "…")[] = [1];

  // Calculate visible page range around current page
  const start = Math.max(2, safeCurrent - 1);
  const end = Math.min(safeTotal - 1, safeCurrent + 1);

  // Always show ellipsis if there are pages before the start range
  if (start > 2) items.push("…");
  for (let p = start; p <= end; p++) items.push(p);
  // Always show ellipsis if there are pages after the end range
  if (end < safeTotal - 1) items.push("…");
  // Always show the last page
  if (safeTotal > 1) items.push(safeTotal);

  return items;
}

export default function DivisionPage({ params }: Props) {
  const { division } = use(params);
  const decodedDivision = decodeURIComponent(division);

  const [page, setPage] = useState(1);

  // ============================================
  // ARTICLES FOR THIS DIVISION
  // ============================================
  const {
    data,
    isLoading: isArticlesLoading,
    isFetching: isArticlesFetching,
    isError: isArticlesError,
  } = useGetAllPublishedArticles(
    { page, limit: PAGE_LIMIT, division: decodedDivision },
    true,
  );

  const articles = data?.articles ?? [];
  const meta = data?.meta;

  const leadArticle = articles[0];
  const sideArticles = articles.slice(1, 4);

  // ============================================
  // CROSS-DIVISION NEWS FOR "আরও পড়ুন"
  // ============================================
  const { data: crossCategoryData, isLoading: isCrossCategoryLoading } =
    useGetAllPublishedArticles({ page: 1, limit: 30, sortBy: "latest" }, true);

  const otherDivisionArticles = (crossCategoryData?.articles ?? [])
    .filter((article) => article.division !== decodedDivision)
    .slice(0, 6);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goToPage = (nextPage: number) => {
    setPage(nextPage);
    scrollToTop();
  };

  // ============================================
  // LOADING
  // ============================================
  if (isArticlesLoading) {
    return (
      <div className="space-y-6">
        <div className="h-10 w-56 animate-pulse bg-gray-100" />

        <div className="grid gap-5 lg:grid-cols-3">
          <div className="h-[380px] animate-pulse bg-gray-100 lg:col-span-2" />
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="h-[118px] animate-pulse bg-gray-100"
              />
            ))}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="h-64 animate-pulse bg-gray-100" />
          ))}
        </div>
      </div>
    );
  }

  // ============================================
  // DIVISION NOT FOUND
  // ============================================
  if (isArticlesError || articles.length === 0) {
    return (
      <div className="space-y-8">
        <div className="border-l-4 border-[#176B45] bg-[#F0F6F1] px-5 py-6">
          <h1 className="mt-2 text-2xl font-bold text-gray-900">
            বিভাগ পাওয়া যায়নি
          </h1>

          <p className="mt-2 text-sm text-gray-600">
            আপনি যে বিভাগ খুঁজছেন সেটি সাময়িকভাবে পাওয়া যাচ্ছে না। নিচের
            যেকোনো বিভাগ থেকে পড়া চালিয়ে যান।
          </p>
        </div>

        <MoreNewsSection
          title="আরও পড়ুন"
          subtitle={`${decodedDivision} ছাড়া বিভিন্ন বিভাগের সর্বশেষ`}
          articles={otherDivisionArticles}
          isLoading={isCrossCategoryLoading}
          viewAllHref="/latest"
          viewAllLabel="সব সংবাদ দেখুন"
        />
      </div>
    );
  }

  // ============================================
  // PAGE
  // ============================================
  const totalPages = meta?.totalPages ?? 1;

  return (
    <div className="space-y-8">
      <header className="border-b-2 border-[#176B45]">
        <div className="inline-flex items-stretch overflow-hidden bg-[#176B45]">
          <h1 className="px-5 py-2.5 text-lg font-bold text-white sm:text-xl">
            {decodedDivision} বিভাগ
          </h1>
          <span className="w-2 bg-[#F59E0B]" aria-hidden="true" />
        </div>
      </header>

      {/* ==========================================
          TOP FEATURED BLOCK
          Lead card (left) + stacked cards (right)
      ========================================== */}
      {leadArticle ? (
        <section className="grid gap-2 bg-white p-2.5 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <LeadArticleCard article={leadArticle} />
          </div>

          {sideArticles.length > 0 && (
            <div className="flex flex-col">
              {sideArticles.map((article) => (
                <ListArticleCard key={article.articleId} article={article} />
              ))}
            </div>
          )}
        </section>
      ) : null}

      {/* ==========================================
          PAGINATION / "আরও খবর"
      ========================================== */}
      {meta && totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="flex flex-col items-center gap-4 border-t border-gray-200 pt-6 sm:flex-row sm:justify-between"
        >
          <button
            type="button"
            disabled={page <= 1 || isArticlesFetching}
            onClick={() => goToPage(page - 1)}
            className="inline-flex items-center gap-1.5 rounded-md border px-4 py-2 text-sm font-semibold text-gray-700 transition hover:border-[#176B45] hover:text-[#176B45] disabled:cursor-not-allowed disabled:opacity-40"
          >
            আগের পৃষ্ঠা
          </button>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {getPageItems(page, totalPages).map((item) =>
              item === "…" ? (
                <span
                  key={item}
                  className="px-1.5 text-sm text-gray-400"
                >
                  …
                </span>
              ) : (
                <button
                  key={item}
                  type="button"
                  aria-current={item === page ? "page" : undefined}
                  onClick={() => goToPage(item)}
                  className={`min-h-9 min-w-9 rounded-md px-2 text-sm font-semibold transition ${
                    item === page
                      ? "bg-[#176B45] text-white"
                      : "border border-gray-200 text-gray-700 hover:border-[#176B45] hover:text-[#176B45]"
                  }`}
                >
                  {item}
                </button>
              ),
            )}
          </div>

          <button
            type="button"
            disabled={page >= totalPages || isArticlesFetching}
            onClick={() => goToPage(page + 1)}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#176B45] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#104B34] disabled:cursor-not-allowed disabled:opacity-40"
          >
            আরও খবর
          </button>
        </nav>
      )}

      {/* ==========================================
          CROSS-DIVISION NEWS
      ========================================== */}
      <MoreNewsSection
        title="আরও পড়ুন"
        subtitle={`${decodedDivision} ছাড়া বিভিন্ন বিভাগের সর্বশেষ`}
        articles={otherDivisionArticles}
        isLoading={isCrossCategoryLoading}
        viewAllHref="/latest"
        viewAllLabel="সব সংবাদ দেখুন"
      />
    </div>
  );
}
