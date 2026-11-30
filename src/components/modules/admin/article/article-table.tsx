"use client";

import Link from "next/link";
import { Edit3, Eye, Flame, Loader2, Star, Trash2 } from "lucide-react";

import type { ArticleStatus, IArticle } from "@/types";

interface ArticleTableProps {
  articles: IArticle[];
  isLoading?: boolean;
  updatingArticleId?: string | null;
  onDelete: (article: IArticle) => void;
  onStatusChange: (article: IArticle, status: ArticleStatus) => void;
  onFlagChange: (
    article: IArticle,
    flag: "isBreaking" | "isFeatured",
    value: boolean,
  ) => void;
}

const statusOptions: ArticleStatus[] = [
  "DRAFT",
  "PENDING",
  "PUBLISHED",
  "ARCHIVED",
];

const flagButtonClass = (active: boolean, activeClass: string) =>
  `inline-flex items-center gap-1 rounded-full border px-2 py-1 text-[10px] font-semibold transition ${
    active
      ? activeClass
      : "border-gray-200 text-gray-400 hover:border-gray-300 hover:text-gray-600"
  }`;

export default function ArticleTable({
  articles,
  isLoading,
  updatingArticleId,
  onDelete,
  onStatusChange,
  onFlagChange,
}: ArticleTableProps) {
  if (isLoading) {
    return (
      <div className="space-y-3 p-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="h-16 animate-pulse rounded-lg bg-gray-100"
          />
        ))}
      </div>
    );
  }

  if (!articles.length) {
    return (
      <div className="flex min-h-64 flex-col items-center justify-center p-8 text-center">
        <div className="mb-3 rounded-full bg-gray-100 p-4">
          <Eye className="h-6 w-6 text-gray-400" />
        </div>
        <h3 className="font-semibold text-gray-800">No articles found</h3>
        <p className="mt-1 text-sm text-gray-500">
          Try changing your search or filters.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[980px] text-left">
        <thead className="border-b bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-5 py-4 font-semibold">Article</th>
            <th className="px-4 py-4 font-semibold">Category</th>
            <th className="px-4 py-4 font-semibold">Status</th>
            <th className="px-4 py-4 font-semibold">Flags</th>
            <th className="px-4 py-4 font-semibold">Views</th>
            <th className="px-4 py-4 font-semibold">Date</th>
            <th className="px-4 py-4 text-right font-semibold">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y">
          {articles.map((article) => {
            const updating = updatingArticleId === article.articleId;

            return (
              <tr
                key={article.articleId}
                className={`transition-colors hover:bg-gray-50/80 ${
                  updating ? "opacity-60" : ""
                }`}
              >
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={article.thumbnail}
                      alt={article.title}
                      className="h-12 w-16 shrink-0 rounded-md object-cover"
                    />

                    <div className="max-w-[300px]">
                      <p className="line-clamp-2 text-sm font-semibold text-gray-800">
                        {article.title}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        {article.author?.fullName || "—"}
                      </p>
                    </div>

                    {updating && (
                      <Loader2 className="size-4 animate-spin text-[#176B45]" />
                    )}
                  </div>
                </td>

                <td className="px-4 py-4 text-sm text-gray-600">
                  {article.category?.name || "—"}
                </td>

                <td className="px-4 py-4">
                  <select
                    value={article.status}
                    disabled={updating}
                    onChange={(event) =>
                      onStatusChange(
                        article,
                        event.target.value as ArticleStatus,
                      )
                    }
                    className="h-9 rounded-lg border border-gray-200 bg-white px-2 text-xs font-medium outline-none focus:border-[#176B45] disabled:cursor-not-allowed"
                  >
                    {statusOptions.map((status) => (
                      <option key={status} value={status}>
                        {status.charAt(0) + status.slice(1).toLowerCase()}
                      </option>
                    ))}
                  </select>
                </td>

                <td className="px-4 py-4">
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      disabled={updating}
                      onClick={() =>
                        onFlagChange(
                          article,
                          "isBreaking",
                          !article.isBreaking,
                        )
                      }
                      className={flagButtonClass(
                        article.isBreaking,
                        "border-red-200 bg-red-50 text-red-600",
                      )}
                      title="Toggle breaking news"
                    >
                      <Flame size={11} />
                      Breaking
                    </button>

                    <button
                      type="button"
                      disabled={updating}
                      onClick={() =>
                        onFlagChange(article, "isFeatured", !article.isFeatured)
                      }
                      className={flagButtonClass(
                        article.isFeatured,
                        "border-amber-200 bg-amber-50 text-amber-600",
                      )}
                      title="Toggle featured article"
                    >
                      <Star size={11} />
                      Featured
                    </button>
                  </div>
                </td>

                <td className="px-4 py-4 text-sm text-gray-600">
                  {article.views.toLocaleString()}
                </td>

                <td className="px-4 py-4 text-sm text-gray-500">
                  {new Date(article.createdAt).toLocaleDateString("en-US")}
                </td>

                <td className="px-4 py-4">
                  <div className="flex items-center justify-end gap-1">
                    {article.status === "PUBLISHED" && (
                      <Link
                        href={`/article/${article.articleId}`}
                        target="_blank"
                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-[#176B45]"
                        title="View article"
                      >
                        <Eye className="h-4 w-4" />
                      </Link>
                    )}

                    <Link
                      href={`/articles/edit/${article.articleId}`}
                      className="rounded-lg p-2 text-gray-500 hover:bg-green-50 hover:text-[#176B45]"
                      title="Edit article"
                    >
                      <Edit3 className="h-4 w-4" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => onDelete(article)}
                      className="rounded-lg p-2 text-gray-500 hover:bg-red-50 hover:text-red-600"
                      title="Delete article"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
