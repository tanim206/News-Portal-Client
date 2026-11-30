"use client";
import { useGetFeaturedArticles } from "@/hooks/article.hook";

import FeaturedArticleCard from "./featured-article-card";

export default function FeaturedArticles() {
  const { data: articles, isLoading } = useGetFeaturedArticles(6);

  const mainArticle = articles?.[0];

  return (
    <section className="space-y-5 mx-auto max-w-7xl">


      {isLoading ? (
        <div className="">
          <div className="h-80 animate-pulse bg-gray-100  lg:col-span-1" />
          <div className="space-y-4 lg:col-span-1">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="h-24 animate-pulse bg-gray-100" />
            ))}
          </div>
          <div className="space-y-4">
            <div className="h-24 animate-pulse bg-gray-100" />
            <div className="h-24 animate-pulse bg-gray-100" />
          </div>
        </div>
      ) : mainArticle ? (
        <div className="">
          <div className="lg:col-span-1">
            <FeaturedArticleCard article={mainArticle} />
          </div>
        </div>
      ) : (
        <p className="rounded-lg border py-10 text-center text-sm text-gray-500">
          নির্বাচিত সংবাদ পাওয়া যায়নি।
        </p>
      )}
    </section>
  );
}
