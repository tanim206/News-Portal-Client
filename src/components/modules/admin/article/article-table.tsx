"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Edit3,
  Eye,
  Flame,
  Loader2,
  MoreVertical,
  Star,
  Trash2,
} from "lucide-react";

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

const statusLabels: Record<ArticleStatus, string> = {
  DRAFT: "খসড়া",
  PENDING: "অপেক্ষমাণ",
  PUBLISHED: "প্রকাশিত",
  ARCHIVED: "আর্কাইভড",
};

function toBanglaNumber(value: number | string | undefined | null): string {
  const num = Number(value ?? 0);
  if (Number.isNaN(num)) return "০";
  return new Intl.NumberFormat("bn-BD", {
    useGrouping: false,
  }).format(num);
}

function formatBanglaDate(dateValue: string | Date): string {
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("bn-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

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
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const menuContainerRef = useRef<HTMLTableSectionElement | null>(null);

  useEffect(() => {
    if (!openMenuId) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setOpenMenuId(null);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [openMenuId]);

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
        <h3 className="font-semibold text-gray-800">
          কোনো সংবাদ পাওয়া যায়নি
        </h3>
        <p className="mt-1 text-sm text-gray-500">
          অনুসন্ধান বা ফিল্টার পরিবর্তন করে পুনরায় চেষ্টা করুন।
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[980px] text-left">
        <thead className="border-b bg-gray-50 text-xs text-gray-500">
          <tr>
            <th className="px-5 py-4 font-semibold">সংবাদ</th>
            <th className="px-4 py-4 font-semibold">বিভাগ</th>
            <th className="px-4 py-4 font-semibold">স্ট্যাটাস</th>
            <th className="px-4 py-4 font-semibold">ফ্ল্যাগ</th>
            <th className="px-4 py-4 font-semibold">পাঠক সংখ্যা</th>
            <th className="px-4 py-4 font-semibold">তারিখ</th>
            <th className="px-4 py-4 text-right font-semibold">কার্যক্রম</th>
          </tr>
        </thead>

        <tbody ref={menuContainerRef} className="divide-y">
          {articles.map((article) => {
            const updating = updatingArticleId === article.articleId;
            const menuOpen = openMenuId === article.articleId;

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
                      className="h-12 w-16 shrink-0 rounded-none border border-gray-200 object-cover"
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
                        {statusLabels[status]}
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
                        onFlagChange(article, "isBreaking", !article.isBreaking)
                      }
                      className={flagButtonClass(
                        article.isBreaking,
                        "border-red-200 bg-red-50 text-red-600",
                      )}
                      title="ব্রেকিং নিউজ টগল করুন"
                    >
                      <Flame size={11} />
                      ব্রেকিং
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
                      title="ফিচার্ড সংবাদ টগল করুন"
                    >
                      <Star size={11} />
                      ফিচার্ড
                    </button>
                  </div>
                </td>

                <td className="px-4 py-4 text-sm text-gray-600">
                  {toBanglaNumber(article.views)}
                </td>

                <td className="px-4 py-4 text-sm text-gray-500">
                  {formatBanglaDate(article.createdAt)}
                </td>

                <td className="px-4 py-4 text-right">
                  <div className="relative inline-flex justify-end">
                    <button
                      type="button"
                      disabled={updating}
                      aria-label="কার্যক্রম মেনু খুলুন"
                      aria-expanded={menuOpen}
                      onClick={() =>
                        setOpenMenuId((prev) =>
                          prev === article.articleId ? null : article.articleId,
                        )
                      }
                      className="inline-flex size-8 items-center justify-center rounded-lg border border-transparent text-gray-500 transition hover:border-gray-200 hover:bg-gray-100 hover:text-[#176B45] disabled:cursor-not-allowed"
                    >
                      <MoreVertical className="h-4 w-4" />
                    </button>

                    {menuOpen && (
                      <div
                        role="menu"
                        className="absolute right-0 top-9 z-30 w-44 rounded-lg border border-gray-200 bg-white py-1.5 text-left shadow-lg"
                      >
                        <Link
                          href={`/articles/${article.articleId}`}
                          role="menuitem"
                          onClick={() => setOpenMenuId(null)}
                          className="flex w-full items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-gray-700 transition hover:bg-gray-50 hover:text-[#176B45]"
                        >
                          <Eye className="h-3.5 w-3.5 text-gray-500" />
                          <span>বিস্তারিত দেখুন</span>
                        </Link>

                        <Link
                          href={`/articles/edit/${article.articleId}`}
                          role="menuitem"
                          onClick={() => setOpenMenuId(null)}
                          className="flex w-full items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-gray-700 transition hover:bg-green-50/70 hover:text-[#176B45]"
                        >
                          <Edit3 className="h-3.5 w-3.5 text-[#176B45]" />
                          <span>সম্পাদনা করুন</span>
                        </Link>

                        <div className="my-1 border-t border-gray-100" />

                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            setOpenMenuId(null);
                            onDelete(article);
                          }}
                          className="flex w-full items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-red-600 transition hover:bg-red-50"
                        >
                          <Trash2 className="h-3.5 w-3.5 text-red-600" />
                          <span>মুছে ফেলুন</span>
                        </button>
                      </div>
                    )}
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
