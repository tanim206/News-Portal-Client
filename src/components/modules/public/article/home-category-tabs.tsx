"use client";

import Link from "next/link";
import { useState } from "react";

import { useGetAllPublishedArticles } from "@/hooks/article.hook";
import { useGetPublicCategories } from "@/hooks/category.hook";
import { resolveCategory } from "@/lib/category";
import type { IArticle } from "@/types";

import ArticleThumbnail from "./article-thumbnail";
import CompactArticleItem from "./compact-article-item";

const TABS = [
  { slug: "international", name: "আন্তর্জাতিক" },
  { slug: "economy", name: "অর্থনীতি" },
] as const;

const TAB_ARTICLE_LIMIT = 5;

const SIDE_SKELETON_KEYS = ["side-1", "side-2", "side-3", "side-4"];

function LeadTabArticle({
  article,
  fallbackCategoryName,
}: {
  article: IArticle;
  fallbackCategoryName: string;
}) {
  return (
    <article className="group">
      <Link href={`/article/${article.articleId}`} className="block">
        <div className="relative overflow-hidden">
          <ArticleThumbnail
            src={article.thumbnail}
            alt={article.title}
            className="aspect-[16/10] w-full rounded-none"
            imageClassName="rounded-none transition-transform duration-500 group-hover:scale-105"
          />

          {article.isBreaking && (
            <span className="absolute left-3 top-3 rounded-none bg-red-600 px-2.5 py-1 text-[11px] font-bold text-white">
              ব্রেকিং
            </span>
          )}
        </div>

        <div className="pt-3">
          <span className="text-[11px] font-bold text-[#176B45] sm:text-xs">
            {article.category?.name ?? fallbackCategoryName}
          </span>

          <h3 className="mt-1.5 line-clamp-2 text-lg font-bold leading-snug text-[#172D24] transition-colors duration-200 group-hover:text-[#176B45] sm:text-xl sm:leading-8">
            {article.title}
          </h3>

          {article.excerpt && (
            <p className="mt-2 line-clamp-3 text-[13px] leading-6 text-gray-600 sm:text-lg sm:leading-7">
              {article.excerpt}
            </p>
          )}

            <time
              dateTime={article.createdAt}
              className="mt-3 block text-xs font-medium text-gray-500"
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

function TabsSkeleton() {
  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="lg:col-span-2">
        <div className="aspect-[16/10] w-full animate-pulse rounded-none bg-gray-100" />
        <div className="mt-4 h-5 w-24 animate-pulse rounded-none bg-gray-100" />
        <div className="mt-3 h-7 w-4/5 animate-pulse rounded-none bg-gray-100" />
        <div className="mt-3 h-4 w-full animate-pulse rounded-none bg-gray-100" />
      </div>

      <div className="space-y-4 lg:col-span-3">
        {SIDE_SKELETON_KEYS.map((key) => (
          <div key={key} className="flex items-center gap-3">
            <div className="h-20 w-28 shrink-0 animate-pulse rounded-none bg-gray-100" />
            <div className="h-5 flex-1 animate-pulse rounded-none bg-gray-100" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HomeCategoryTabs() {
  const [activeSlug, setActiveSlug] = useState<string>(TABS[0].slug);

  const activeTab = TABS.find((tab) => tab.slug === activeSlug) ?? TABS[0];

  const { data: categories = [], isLoading: isCategoriesLoading } =
    useGetPublicCategories();

  const category = resolveCategory(categories, activeTab.slug, activeTab.name);

  const { data, isLoading: isArticlesLoading } = useGetAllPublishedArticles(
    {
      page: 1,
      limit: TAB_ARTICLE_LIMIT,
      categoryId: category?.categoryId,
    },
    Boolean(category?.categoryId),
  );

  const articles = data?.articles ?? [];
  const leadArticle = articles[0];
  const sideArticles = articles.slice(1, TAB_ARTICLE_LIMIT);

  const isLoading =
    isCategoriesLoading || (Boolean(category) && isArticlesLoading);

  return (
    <section
      aria-label="আন্তর্জাতিক ও অর্থনীতি সংবাদ"
      className="overflow-hidden border border-gray-200 bg-white"
    >
      <div className="flex items-stretch justify-between border-b border-gray-200">
        <div
          role="tablist"
          aria-label="আন্তর্জাতিক ও অর্থনীতি সংবাদ"
          className="flex min-w-0"
        >
          {TABS.map((tab) => {
            const isActive = tab.slug === activeSlug;

            return (
              <button
                key={tab.slug}
                type="button"
                role="tab"
                id={`home-tab-${tab.slug}`}
                aria-selected={isActive}
                aria-controls="home-tab-panel"
                onClick={() => setActiveSlug(tab.slug)}
                className={`relative shrink-0 px-4 py-3 text-sm font-bold transition-colors duration-200 sm:px-6 sm:text-base ${
                  isActive
                    ? "bg-[#176B45] text-white"
                    : "text-[#26352D] hover:bg-[#F0F6F1] hover:text-[#176B45]"
                }`}
              >
                {tab.name}

                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[3px] bg-[#F5C542]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <Link
          href={`/article-category/${encodeURIComponent(
            category?.slug ?? activeTab.slug,
          )}`}
          className="hidden shrink-0 items-center px-4 text-xs font-bold text-[#176B45] transition-colors hover:text-[#104B34] hover:underline sm:flex"
        >
          সব খবর
        </Link>
      </div>

      <div
        id="home-tab-panel"
        role="tabpanel"
        aria-labelledby={`home-tab-${activeTab.slug}`}
        className="p-4 sm:p-5"
      >
        {isLoading ? (
          <TabsSkeleton />
        ) : leadArticle ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Left - 50% */}
            <div className="min-w-0">
              <LeadTabArticle
                article={leadArticle}
                fallbackCategoryName={activeTab.name}
              />
            </div>

            {/* Right - 50% */}
            {sideArticles.length > 0 && (
              <div className="flex min-w-0 flex-col gap-4 lg:border-l lg:border-gray-200 lg:pl-6">
                {sideArticles.map((article) => (
                  <CompactArticleItem
                    key={article.articleId}
                    article={article}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <p className="py-10 text-center text-sm text-gray-500">
            {activeTab.name} বিভাগে এখনো কোনো সংবাদ প্রকাশিত হয়নি।
          </p>
        )}
      </div>
    </section>
  );
}
