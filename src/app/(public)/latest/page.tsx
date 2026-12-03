"use client";

import { useState } from "react";

import { useGetAllPublishedArticles } from "@/hooks/article.hook";

import ArticleGrid from "@/components/modules/public/article/article-grid";
import ArticlePagination from "@/components/modules/admin/article/article-pagination";

export default function LatestArticlesPage() {
  const [page, setPage] = useState(1);

  const { data, isLoading } = useGetAllPublishedArticles({
    page,
    limit: 12,
    sortBy: "latest",
  });

  const articles = data?.articles ?? [];
  const meta = data?.meta;

  const handlePageChange = (nextPage: number) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="space-y-7 py-2">
      <div className="mb-6">
        {/* Banner Heading */}
        <div className="border-b-2 border-[#176B45]">
          <div className="inline-flex items-stretch overflow-hidden bg-[#176B45]">
            <h1 className="px-5 py-2.5 text-lg font-bold text-white sm:text-xl">
              সর্বশেষ সব সংবাদ
            </h1>
            <span className="w-2 bg-[#F59E0B]" aria-hidden="true" />
          </div>
        </div>
      </div>

      <ArticleGrid articles={articles} isLoading={isLoading} />

      {meta && (
        <ArticlePagination
          page={meta.page}
          totalPages={meta.totalPages}
          total={meta.total}
          limit={meta.limit}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
}
