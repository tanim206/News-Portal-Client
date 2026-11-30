"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

import { useGetSameCategoryRelatedArticles } from "@/hooks/article.hook";

import type { IArticle } from "@/types";

interface RelatedArticlesByCategoryProps {
  articleId: string;
}

export function RelatedArticlesByCategory({
  articleId,
}: RelatedArticlesByCategoryProps) {
  const {
    data: relatedData,
    isLoading: relatedIsLoading,
    isEnabled,
  } = useGetSameCategoryRelatedArticles(articleId, 3);

  const [showSection, setShowSection] = useState(false);

  // Trigger the related articles query when articleId is available
  useEffect(() => {
    if (articleId) {
      setShowSection(true);
    }
  }, [articleId]);

  // If articleId not available yet, hide section
  if (!articleId) {
    return null;
  }

  const relatedArticles = relatedData ?? [];

  if (relatedIsLoading && !relatedArticles.length) {
    return (
      <div className="mt-6 p-4 border border-gray-200/50">
        <p className="text-sm text-gray-500">Loading related articles...</p>
      </div>
    );
  }

  if (relatedArticles.length === 0) {
    return (
      <div className="mt-6 p-4 border border-gray-200/50 text-center">
        <p className="text-sm text-gray-500">
          No other published articles in this category yet.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8 border-t border-gray-200/20 pt-8">
      <h3 className="font-bold text-2xl text-gray-900 mb-4">
        আরও খবর পড়ুন
        {/* {`${articleId.length > 0 ? `একই ক্যাটাগরির আরো ${relatedArticles.length} খবর` : `একই ক্যাটাগরির আরও খবর`}`} */}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {relatedArticles.map((article: IArticle) => (
          <div
            key={article.articleId}
            className="group rounder  overflow-hidden transition-colors"
          >
            {/* Article Image */}
            {article.thumbnail && (
              <a
                href={`/article/${article.articleId}`}
                className="relative flex h-48 w-full overflow-hidden group-hover:opacity-90"
              >
                <img
                  src={article.thumbnail}
                  alt={article.title}
                  className="absolute inset-0 w-full h-full object-cover transition-opacity"
                />
              </a>
            )}

            <a
              href={`/article/${article.articleId}`}
              className="block text-sm font-medium text-gray-900 mt-4  hover:text-[#176B45] transition-colors"
            >
              {article.title}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
