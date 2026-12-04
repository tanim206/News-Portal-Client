"use client";

import { useGetFeaturedArticles } from "@/hooks/article.hook";
import FeaturedArticleCard from "./featured-article-card";
import GlobalArticleSidebar from "@/layout/global-article-sidebar";

export default function FeaturedArticles() {
  const { data: articles, isLoading } = useGetFeaturedArticles(6);

  const mainArticle = articles?.[0];

  return (
    <section className="mx-auto w-full max-w-7xl">
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-7">
        {/* FEATURED ARTICLE */}
        <div className="min-w-0 lg:col-span-8">
          {isLoading ? (
            <div className="animate-pulse space-y-4">
              <div className="h-[300px] rounded-xl bg-gray-100 md:h-[480px]" />
              <div className="h-8 w-3/4 rounded bg-gray-100" />
              <div className="h-4 w-full rounded bg-gray-100" />
              <div className="h-4 w-2/3 rounded bg-gray-100" />
            </div>
          ) : mainArticle ? (
            <FeaturedArticleCard article={mainArticle} />
          ) : (
            <div className="flex min-h-[300px] items-center justify-center rounded-xl border border-gray-200 bg-gray-50">
              <p className="text-sm text-gray-500">
                নির্বাচিত সংবাদ পাওয়া যায়নি।
              </p>
            </div>
          )}
        </div>

        {/* GLOBAL ARTICLE SIDEBAR */}
        <aside className="min-w-0 lg:col-span-4">
          <div className="lg:sticky lg:top-20">
            <GlobalArticleSidebar />
          </div>
        </aside>
      </div>
    </section>
  );
}
