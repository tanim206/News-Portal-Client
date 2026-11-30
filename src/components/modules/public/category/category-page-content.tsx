"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import {
  ChevronLeft,
  ChevronRight,
  Layers,
  Newspaper,
} from "lucide-react";

import { useGetAllPublishedArticles } from "@/hooks/article.hook";
import { getPublicCategories } from "@/api/category.api";
import LeadArticleCard from "@/components/modules/public/article/lead-article-card";
import ListArticleCard from "@/components/modules/public/article/list-article-card";
import MoreNewsSection from "@/components/modules/public/article/more-news-section";
import SmallArticleCard from "@/components/modules/public/article/small-article-card";
import { getAllCategoryLinks } from "@/lib/navigation";

interface Props {
  slug: string;
}

const PAGE_LIMIT = 12;
const CROSS_CATEGORY_LIMIT = 30;
const MAX_PAGE_BUTTONS = 5;

/** Builds a compact page list around the active page (1 … 4 5 6 … 20). */
function getPageItems(current: number, total: number): (number | "…")[] {
  if (total <= MAX_PAGE_BUTTONS) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  const items: (number | "…")[] = [1];

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) items.push("…");
  for (let page = start; page <= end; page++) items.push(page);
  if (end < total - 1) items.push("…");

  items.push(total);

  return items;
}

export default function CategoryPageContent({ slug }: Props) {
  const [page, setPage] = useState(1);

  // A new category always starts on page 1.
  useEffect(() => {
    setPage(1);
  }, [slug]);

  // ============================================
  // CATEGORIES (slug -> categoryId resolution)
  // ============================================
  const {
    data: categories = [],
    isLoading: isCategoryLoading,
    isError: isCategoryError,
  } = useQuery({
    queryKey: ["public-categories"],
    queryFn: () => getPublicCategories(),
  });

  const category = Array.isArray(categories)
    ? categories.find((item) => item.slug === slug)
    : undefined;

  // ============================================
  // ARTICLES FOR THIS CATEGORY
  // ============================================
  const {
    data,
    isLoading: isArticlesLoading,
    isFetching: isArticlesFetching,
    isError: isArticlesError,
  } = useGetAllPublishedArticles(
    { page, limit: PAGE_LIMIT, categoryId: category?.categoryId },
    Boolean(category?.categoryId),
  );

  const articles = data?.articles ?? [];
  const meta = data?.meta;

  const leadArticle = articles[0];
  const sideArticles = articles.slice(1, 4);
  const gridArticles = articles.slice(4);

  // ============================================
  // CROSS-CATEGORY NEWS FOR "আরও পড়ুন"
  // ============================================
  const { data: crossCategoryData, isLoading: isCrossCategoryLoading } =
    useGetAllPublishedArticles(
      { page: 1, limit: CROSS_CATEGORY_LIMIT, sortBy: "latest" },
      Boolean(category?.categoryId),
    );

  const otherCategoryArticles = (crossCategoryData?.articles ?? [])
    .filter((article) => article.categoryId !== category?.categoryId)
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
  if (isCategoryLoading) {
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
  // CATEGORY NOT FOUND — NO DEAD END
  // ============================================
  if (isCategoryError || !category) {
    const otherCategories = getAllCategoryLinks().slice(0, 12);

    return (
      <div className="space-y-8">
        <div className="border-l-4 border-[#176B45] bg-[#F0F6F1] px-5 py-6">
          <p className="text-xs font-bold uppercase tracking-wider text-[#176B45]">
            Category
          </p>

          <h1 className="mt-2 text-2xl font-bold text-gray-900">
            ক্যাটাগরি পাওয়া যায়নি
          </h1>

          <p className="mt-2 text-sm text-gray-600">
            আপনি যে ক্যাটাগরিটি খুঁজছেন সেটি সাময়িকভাবে পাওয়া যাচ্ছে না।
            নিচের যেকোনো বিভাগ থেকে পড়া চালিয়ে যান।
          </p>
        </div>

        <div>
          <div className="mb-4 flex items-center gap-2 border-b-2 border-[#176B45] pb-3">
            <Layers size={18} className="text-[#176B45]" />
            <h2 className="text-lg font-bold text-gray-900">সকল বিভাগ</h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {otherCategories.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full bg-gray-100 px-3.5 py-2 text-xs font-semibold text-gray-700 transition hover:bg-[#176B45] hover:text-white"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ============================================
  // PAGE
  // ============================================
  const totalPages = meta?.totalPages ?? 1;
  const total = meta?.total ?? 0;

  return (
    <div className="space-y-8">
      {/* ==========================================
          CATEGORY HEADER / BADGE
      ========================================== */}
      <header className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#176B45] pb-4">
        <div className="flex items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-[#176B45] text-white">
            <Newspaper size={22} />
          </span>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#176B45]">
              News Category
            </p>

            <h1 className="mt-1 text-2xl font-bold leading-tight text-gray-900 md:text-3xl">
              {category.name}
            </h1>
          </div>
        </div>

        <span className="rounded-full bg-[#EAF4EE] px-3.5 py-1.5 text-xs font-bold text-[#176B45]">
          মোট সংবাদ: {total}
        </span>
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
        <section className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <LeadArticleCard article={leadArticle} />
          </div>

          {sideArticles.length > 0 && (
            <div className="flex flex-col divide-y divide-gray-100 overflow-hidden rounded-xl border border-gray-200 bg-white">
              <div className="bg-[#104B34] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#F5C542]">
                এই মুহূর্তে
              </div>

              {sideArticles.map((article) => (
                <ListArticleCard
                  key={article.articleId}
                  article={article}
                />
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
          সংবাদ লোড করা সম্ভব হয়নি। আবার চেষ্টা করুন।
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
            এই ক্যাটাগরিতে এখনো কোনো সংবাদ প্রকাশিত হয়নি।
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            নতুন সংবাদ প্রকাশিত হলে এখানে দেখা যাবে।
          </p>
        </div>
      ) : (
        <section>
          <div className="mb-5 flex items-center justify-between border-b-2 border-[#176B45] pb-3">
            <h2 className="text-lg font-bold text-gray-900 md:text-xl">
              {category.name} এর সর্বশেষ সংবাদ
            </h2>

            <span className="text-xs font-semibold text-gray-500">
              {page} / {Math.max(totalPages, 1)}
            </span>
          </div>

          {gridArticles.length > 0 ? (
            <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
              {gridArticles.map((article) => (
                <SmallArticleCard key={article.articleId} article={article} />
              ))}
            </div>
          ) : (
            <p className="rounded-lg border border-gray-200 bg-white py-8 text-center text-sm text-gray-500">
              আর কোনো সংবাদ পাওয়া যায়নি।
            </p>
          )}
        </section>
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
            disabled={page <= 1 || isArticlesFetching}
            onClick={() => goToPage(page - 1)}
            className="inline-flex items-center gap-1.5 rounded-md border px-4 py-2 text-sm font-semibold text-gray-700 transition hover:border-[#176B45] hover:text-[#176B45] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft size={16} />
            আগের পৃষ্ঠা
          </button>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {getPageItems(page, totalPages).map((item, index) =>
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
            <ChevronRight size={16} />
          </button>
        </nav>
      )}

      {/* ==========================================
          CROSS-CATEGORY NEWS
      ========================================== */}
      <MoreNewsSection
        title="আরও পড়ুন"
        subtitle={`${category.name} ছাড়া অন্যান্য বিভাগের সর্বশেষ সংবাদ`}
        articles={otherCategoryArticles}
        isLoading={isCrossCategoryLoading}
        viewAllHref="/latest"
        viewAllLabel="সব সংবাদ দেখুন"
      />

      {/* ==========================================
          ALL CATEGORY CHIPS
      ========================================== */}
      {/* <section className="border-t border-gray-200 pt-8">
        <div className="mb-4 flex items-center gap-2 border-b-2 border-[#176B45] pb-3">
          <Layers size={18} className="text-[#176B45]" />

          <h2 className="text-lg font-bold text-gray-900">অন্যান্য বিভাগ</h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {getAllCategoryLinks().map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full px-3.5 py-2 text-xs font-semibold transition ${
                item.slug === category.slug
                  ? "bg-[#176B45] text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-[#176B45] hover:text-white"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </section> */}
    </div>
  );
}
