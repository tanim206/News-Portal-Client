"use client";

import { useState } from "react";
import { useGetAllPublishedArticles } from "@/hooks/article.hook";
import LeadArticleCard from "@/components/modules/public/article/lead-article-card";
import ListArticleCard from "@/components/modules/public/article/list-article-card";
import MoreNewsSection from "@/components/modules/public/article/more-news-section";
import SmallArticleCard from "@/components/modules/public/article/small-article-card";

interface Props {
  division: string;
  district: string;
}

export default function DivisionDistrictPageContent({
  division,
  district,
}: Props) {
  const decodedDivision = decodeURIComponent(division);
  const decodedDistrict = decodeURIComponent(district);

  const PAGE_LIMIT = 12;
  const [page, setPage] = useState(1);

  // ============================================
  // ARTICLES FOR THIS DIVISION + DISTRICT
  // ============================================
  const {
    data,
    isLoading: isArticlesLoading,
    isFetching: isArticlesFetching,
    isError: isArticlesError,
  } = useGetAllPublishedArticles(
    {
      page,
      limit: PAGE_LIMIT,
      division: decodedDivision,
      district: decodedDistrict,
    },
    true,
  );

  const articles = data?.articles ?? [];
  const meta = data?.meta;

  const leadArticle = articles[0];
  const sideArticles = articles.slice(1, 4);
  const gridArticles = articles.slice(4);

  // ============================================
  // CROSS-DIVISION/DISTRICT NEWS FOR "আরও পড়ুন"
  // ============================================
  const { data: crossCategoryData, isLoading: isCrossCategoryLoading } =
    useGetAllPublishedArticles({ page: 1, limit: 30, sortBy: "latest" }, true);

  const otherDivisionDistrictArticles = (crossCategoryData?.articles ?? [])
    .filter(
      (article) =>
        article.division !== decodedDivision ||
        article.district !== decodedDistrict,
    )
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
              <div key={index} className="h-[118px] animate-pulse bg-gray-100" />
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
  // DIVISION+DISTRICT NOT FOUND
  // ============================================
  if (isArticlesError || articles.length === 0) {
    return (
      <div className="space-y-8">
        <div className="border-l-4 border-[#176B45] bg-[#F0F6F1] px-5 py-6">
          <h1 className="mt-2 text-2xl font-bold text-gray-900">
            জেলা পাওয়া যায়নি
          </h1>

          <p className="mt-2 text-sm text-gray-600">
            আপনি যে জেলা খুঁজছেন সেটি সময়적으로 পাওয়া যাচ্ছে না। নিচের যেকোনো
            জেলা থেকে পড়া চালিয়ে যান।
          </p>
        </div>
      </div>
    );
  }

  // ============================================
  // PAGE
  // ============================================
  const totalPages = meta?.totalPages ?? 1;

  const MAX_PAGE_BUTTONS = 5;
  function getPageItems(current: number, total: number): (number | "…")[] {
    if (total <= MAX_PAGE_BUTTONS) {
      return Array.from({ length: total }, (_, index) => index + 1);
    }

    const items: (number | "…")[] = [1];

    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);

    if (start > 2) items.push("…");
    for (let page = start; page <= end; page++) items.push(page);
    if (end < total - 1) items.push(total);

    return items;
  }

  return (
    <div className="space-y-8">
      <header className="border-b-2 border-[#176B45]">
        <div className="inline-flex items-stretch overflow-hidden bg-[#176B45]">
          <h1 className="px-5 py-2.5 text-lg font-bold text-white sm:text-xl">
            {decodedDistrict} ${decodedDivision}division
          </h1>
          <span className="w-2 bg-[#F59E0B]" aria-hidden="true" />
        </div>
      </header>

      {/* ==========================================
          TOP FEATURED BLOCK
          Lead card (left) + stacked cards (right)
      ========================================== */}
      {isArticlesLoading && articles.length === 0 ? (
        <div className="grid gap-5 lg:grid-cols-3">
          <div className="h-[380px] animate-pulse bg-gray-100 lg:col-span-2" />

          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="h-[118px] animate-pulse bg-gray-100" />
            ))}
          </div>
        </div>
      ) : leadArticle ? (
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
          MULTI-COLUMN ARTICLE GRID
      ========================================== */}
      {isArticlesError ? (
        <div className="border border-gray-200 py-16 text-center text-sm text-red-600">
          সংবাদ লোড করা সম্ভব হয়নি। আবার চেষ্টা করুন。
        </div>
      ) : isArticlesLoading && articles.length === 0 ? (
        <section>
          <div className="mb-5 h-8 w-64 animate-pulse bg-gray-100" />

          <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="h-64 animate-pulse bg-gray-100" />
            ))}
          </div>
        </section>
      ) : articles.length === 0 ? (
        <div className="border border-dashed border-gray-300 bg-white py-16 text-center">
          <h2 className="text-lg font-bold text-gray-800">
            এই জেলায় এখনো কোনো সংবাদ প্রকাশিত হয়নি।
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            নতুন সংবাদ প্রকাশিত হলে এখানে দেখা যাবে。
          </p>
        </div>
      ) : (
        <section></section>
      )}

      {/* ==========================================
          PAGINATION / "আরও খবর"
      ========================================== */}
      {!isArticlesLoading && meta && totalPages > 1 && (
        <nav
          aria-label="Pagination"
          className="flex flex-col items-center gap-4 border-t border-gray-200 pt-6 sm:flex-row sm:justify-between"
        >
          <button
            type="button"
            disabled={1 <= 1 || isArticlesFetching}
            onClick={() => goToPage(1)}
            className="inline-flex items-center gap-1.5 rounded-md border px-4 py-2 text-sm font-semibold text-gray-700 transition hover:border-[#176B45] hover:text-[#176B45] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="size-4"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
            আগের পৃষ্ঠা
          </button>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {getPageItems(1, totalPages).map((item, index) =>
              item === "…" ? (
                <span
                  key={`gap-${index}`}
                  className="px-1.5 text-sm text-gray-400"
                >
                  …
                </span>
              ) : (
                <button
                  key={item}
                  type="button"
                  aria-current={item === 1 ? "page" : undefined}
                  onClick={() => goToPage(item)}
                  className={`min-h-9 min-w-9 rounded-md px-2 text-sm font-semibold transition ${
                    item === 1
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
            disabled={1 >= totalPages || isArticlesFetching}
            onClick={() => goToPage(totalPages)}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#176B45] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#104B34] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="size-4"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M14.707 5.293a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            আরও খবর
          </button>
        </nav>
      )}

      {/* ==========================================
          CROSS-DIVISION/DISTRICT NEWS
      ========================================== */}
      <MoreNewsSection
        title="আরও পড়ুন"
        subtitle={`${decodedDistrict} ${decodedDivision}division ছara অন্যান্য`}
        articles={otherDivisionDistrictArticles}
        isLoading={isCrossCategoryLoading}
        viewAllHref="/latest"
        viewAllLabel="সব সংবাদ দেখুন"
      />
    </div>
  );
}
