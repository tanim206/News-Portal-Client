"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { useGetAllPublishedArticles } from "@/hooks/article.hook";
import { getCategoryUrl } from "@/lib/navigation";
import type { IArticle } from "@/types";

interface GlobalArticleSidebarProps {
  /** Optional override — the sidebar fetches its own live data when empty. */
  latestArticles?: IArticle[];
  /** Optional override — the sidebar fetches its own live data when empty. */
  popularArticles?: IArticle[];
}

type SidebarTab = "latest" | "popular";

const SIDEBAR_LIMIT = 8;

function formatShortDate(date: string) {
  return new Date(date).toLocaleDateString("bn-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function GlobalArticleSidebar({
  latestArticles,
  popularArticles,
}: GlobalArticleSidebarProps) {
  const [activeTab, setActiveTab] = useState<SidebarTab>("latest");

  const shouldFetchLatest = !latestArticles?.length;
  const shouldFetchPopular = !popularArticles?.length;

  const { data: latestData, isLoading: isLatestLoading } =
    useGetAllPublishedArticles(
      { page: 1, limit: SIDEBAR_LIMIT, sortBy: "latest" },
      shouldFetchLatest,
    );

  const { data: popularData, isLoading: isPopularLoading } =
    useGetAllPublishedArticles(
      { page: 1, limit: SIDEBAR_LIMIT, sortBy: "views" },
      shouldFetchPopular,
    );

  const latest = latestArticles?.length
    ? latestArticles
    : (latestData?.articles ?? []);

  const popular = popularArticles?.length
    ? popularArticles
    : (popularData?.articles ?? []);

  const isLoading =
    activeTab === "latest" ? isLatestLoading : isPopularLoading;

  const articles = activeTab === "latest" ? latest : popular;

  return (
    <aside className="w-full lg:w-[320px] lg:shrink-0">
      <div className="lg:sticky lg:top-24">
        {/* Advertisement */}
        <div className="mb-5">
          <div className="flex h-[180px] items-center justify-center border border-dashed border-gray-300 bg-gray-50">
            <div className="text-center">
              <p className="text-xs font-medium uppercase tracking-wider text-gray-400">
                Advertisement
              </p>

              <p className="mt-1 text-sm text-gray-400">300 × 180</p>
            </div>
          </div>
        </div>

        {/* Article Tabs — সর্বশেষ / জনপ্রিয় */}
        <div className="mb-5 overflow-hidden border border-gray-200 bg-white">
          <div className="grid grid-cols-2 bg-[#104B34]">
            <button
              type="button"
              onClick={() => setActiveTab("latest")}
              aria-pressed={activeTab === "latest"}
              className={`px-4 py-3 text-sm font-semibold transition-colors ${
                activeTab === "latest"
                  ? "bg-[#176B45] text-white"
                  : "text-white/75 hover:bg-white/10"
              }`}
            >
              সর্বশেষ
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("popular")}
              aria-pressed={activeTab === "popular"}
              className={`px-4 py-3 text-sm font-semibold transition-colors ${
                activeTab === "popular"
                  ? "bg-[#176B45] text-white"
                  : "text-white/75 hover:bg-white/10"
              }`}
            >
              জনপ্রিয়
            </button>
          </div>

          {/* Independently Scrollable List */}
          <div className="max-h-[calc(100vh-340px)] min-h-[300px] overflow-y-auto">
            {isLoading && articles.length === 0 ? (
              <div className="divide-y divide-gray-100">
                {Array.from({ length: 5 }).map((_, index) => (
                  <div key={index} className="flex gap-3 p-3">
                    <div className="h-[68px] w-[88px] shrink-0 animate-pulse rounded-md bg-gray-100" />

                    <div className="flex-1 space-y-2 py-1">
                      <div className="h-3.5 w-full animate-pulse rounded bg-gray-100" />
                      <div className="h-3.5 w-2/3 animate-pulse rounded bg-gray-100" />
                      <div className="h-3 w-1/3 animate-pulse rounded bg-gray-100" />
                    </div>
                  </div>
                ))}
              </div>
            ) : articles.length > 0 ? (
              <div className="divide-y divide-gray-100">
                {articles.map((article, index) => (
                  <Link
                    key={article.articleId}
                    href={`/article/${article.articleId}`}
                    className="group flex gap-3 p-3 transition-colors hover:bg-[#F5F8F5]"
                  >
                    {activeTab === "popular" && (
                      <span className="w-6 shrink-0 pt-1 text-lg font-bold text-[#176B45]/40">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    )}

                    <div className="relative h-[68px] w-[88px] shrink-0 overflow-hidden rounded-md bg-gray-100">
                      <Image
                        src={article.thumbnail}
                        alt={article.title}
                        fill
                        unoptimized
                        sizes="88px"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="line-clamp-2 text-sm font-semibold leading-5 text-[#26352D] transition-colors group-hover:text-[#176B45]">
                        {article.title}
                      </h3>

                      <p className="mt-2 text-xs text-gray-500">
                        {formatShortDate(article.createdAt)}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="flex min-h-[200px] items-center justify-center p-5 text-sm text-gray-500">
                কোনো সংবাদ পাওয়া যায়নি।
              </div>
            )}
          </div>

          {/* View all */}
          <Link
            href={activeTab === "latest" ? "/latest" : "/popular"}
            className="block border-t border-gray-100 bg-[#F5F8F5] px-4 py-3 text-center text-xs font-bold text-[#176B45] transition hover:bg-[#EAF4EE]"
          >
            {activeTab === "latest"
              ? "সব সর্বশেষ সংবাদ দেখুন"
              : "সব জনপ্রিয় সংবাদ দেখুন"}
          </Link>
        </div>

        {/* Promo card */}
        <div className="mb-5 overflow-hidden rounded-lg bg-[#176B45] px-4 py-5 text-white">
          <p className="text-sm font-bold">নিউজলেটার সাবস্ক্রাইব করুন</p>

          <p className="mt-1 text-xs leading-5 text-white/80">
            প্রতিদিন সকালে সেরা খবরগুলো পেতে আমাদের সাথে থাকুন।
          </p>

          <Link
            href="/latest"
            className="mt-3 inline-block rounded bg-[#F5C542] px-4 py-2 text-xs font-bold text-[#104B34] transition hover:bg-white"
          >
            শুরু করুন
          </Link>
        </div>
      </div>
    </aside>
  );
}
