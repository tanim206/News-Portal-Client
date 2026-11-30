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
      <div className="border-b pb-5">
        <p className="text-sm font-semibold text-[#176B45]">MOST READ</p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900">
          সর্বাধিক পঠিত সংবাদ
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          পাঠকদের সবচেয়ে বেশি পড়া ও জনপ্রিয় সংবাদগুলো এক জায়গায় পড়ুন।
        </p>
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
