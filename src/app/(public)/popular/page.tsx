"use client";

import { useState } from "react";

import { useGetAllPublishedArticles } from "@/hooks/article.hook";

import ArticleGrid from "@/components/modules/public/article/article-grid";
import ArticlePagination from "@/components/modules/admin/article/article-pagination";

export default function PopularArticlesPage() {
  const [page, setPage] = useState(1);

  const { data, isLoading } = useGetAllPublishedArticles({
    page,
    limit: 12,
    sortBy: "views",
  });

  const articles = data?.articles ?? [];
  const meta = data?.meta;

  return (
    <div className="space-y-7">
      <div className="pb-5">
        <div className="flex items-end">
          <h1 className="shrink-0 border-r-[7px] border-[#F5A000] bg-[#176B45] px-5 py-3 text-xl font-bold text-white sm:text-2xl">
            সর্বাধিক পঠিত সংবাদ
          </h1>

          <div className="mb-0 h-[2px] flex-1 bg-[#176B45]" />
        </div>
      </div>
      <ArticleGrid articles={articles} isLoading={isLoading} />

      {meta && (
        <ArticlePagination
          page={meta.page}
          totalPages={meta.totalPages}
          total={meta.total}
          limit={meta.limit}
          onPageChange={setPage}
        />
      )}
    </div>
  );
}
