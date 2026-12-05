"use client";

import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  CalendarDays,
  Edit3,
  Eye,
  FileText,
  Flame,
} from "lucide-react";

import type { ArticleStatus, IArticle } from "@/types";

interface BreakingNewsTableProps {
  articles: IArticle[];
  isLoading?: boolean;
  isReordering?: boolean;
  onMove: (articleId: string, direction: "up" | "down") => void;
}

const statusLabels: Record<ArticleStatus, string> = {
  DRAFT: "খসড়া",
  PENDING: "অপেক্ষমাণ",
  PUBLISHED: "প্রকাশিত",
  ARCHIVED: "আর্কাইভড",
};

const statusStyles: Record<ArticleStatus, string> = {
  DRAFT: "bg-gray-100 text-gray-600 border-gray-200",
  PENDING: "bg-amber-50 text-amber-700 border-amber-200",
  PUBLISHED: "bg-emerald-50 text-emerald-700 border-emerald-200",
  ARCHIVED: "bg-slate-100 text-slate-600 border-slate-200",
};

function toBanglaNumber(value: number | string | undefined | null): string {
  const num = Number(value ?? 0);

  if (Number.isNaN(num)) return "০";

  return new Intl.NumberFormat("bn-BD", {
    useGrouping: false,
  }).format(num);
}

function formatBanglaDate(dateValue: string | Date | null | undefined): string {
  if (!dateValue) return "—";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat("bn-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export default function BreakingNewsTable({
  articles,
  isLoading,
  isReordering,
  onMove,
}: BreakingNewsTableProps) {
  if (isLoading) {
    return (
      <div className="space-y-3 p-5">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="flex items-center gap-4 rounded-xl border border-gray-100 p-4"
          >
            <div className="h-10 w-14 animate-pulse rounded-lg bg-gray-100" />

            <div className="h-12 w-16 animate-pulse rounded-xl bg-gray-100" />

            <div className="flex-1 space-y-2">
              <div className="h-3 w-2/3 animate-pulse rounded-full bg-gray-100" />
              <div className="h-2.5 w-1/3 animate-pulse rounded-full bg-gray-100" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!articles.length) {
    return (
      <div className="flex min-h-[320px] flex-col items-center justify-center px-6 py-12 text-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50">
          <Flame className="h-7 w-7 text-red-500" />
        </div>

        <h3 className="text-base font-bold text-gray-800">
          কোনো ব্রেকিং নিউজ পাওয়া যায়নি
        </h3>

        <p className="mt-2 max-w-sm text-sm leading-6 text-gray-400">
          সংবাদ তৈরি করে ব্রেকিং নিউজ হিসেবে চিহ্নিত করুন, তারপর এখান থেকে
          টিকার ক্রম সাজান।
        </p>

        <Link
          href="/articles/create"
          className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#176B45] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#104B34]"
        >
          <FileText className="size-4" />
          ক্রিয়েট আর্টিকেল
        </Link>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1040px] border-collapse text-left">
        <thead>
          <tr className="border-b border-gray-100 bg-[#F8FAF9]">
            <th className="w-[100px] px-6 py-4">
              <span className="text-[11px] font-bold tracking-wide text-gray-500">
                ক্রম
              </span>
            </th>

            <th className="w-[34%] px-4 py-4">
              <span className="text-[11px] font-bold tracking-wide text-gray-500">
                সংবাদ
              </span>
            </th>

            <th className="px-4 py-4">
              <span className="text-[11px] font-bold tracking-wide text-gray-500">
                বিভাগ
              </span>
            </th>

            <th className="px-4 py-4">
              <span className="text-[11px] font-bold tracking-wide text-gray-500">
                অবস্থা
              </span>
            </th>

            <th className="px-4 py-4">
              <span className="text-[11px] font-bold tracking-wide text-gray-500">
                পাঠক
              </span>
            </th>

            <th className="px-4 py-4">
              <span className="text-[11px] font-bold tracking-wide text-gray-500">
                তারিখ
              </span>
            </th>

            <th className="px-5 py-4 text-right">
              <span className="text-[11px] font-bold tracking-wide text-gray-500">
                কার্যক্রম
              </span>
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {articles.map((article, index) => {
            const isFirst = index === 0;
            const isLast = index === articles.length - 1;

            return (
              <tr
                key={article.articleId}
                className={`group transition-colors duration-200 hover:bg-[#F8FAF9] ${
                  isReordering ? "opacity-75" : ""
                }`}
              >
                {/* Order controls */}
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-lg border border-[#176B45]/10 bg-[#176B45]/5 px-2 text-xs font-bold text-[#176B45]">
                      {toBanglaNumber(index + 1)}
                    </span>

                    <div className="flex flex-col gap-1">
                      <button
                        type="button"
                        disabled={isFirst || isReordering}
                        onClick={() => onMove(article.articleId, "up")}
                        aria-label="উপরে সরান"
                        title="উপরে সরান"
                        className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-gray-200 bg-white text-gray-500 transition-colors hover:border-[#176B45]/30 hover:bg-[#176B45]/5 hover:text-[#176B45] disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        disabled={isLast || isReordering}
                        onClick={() => onMove(article.articleId, "down")}
                        aria-label="নিচে সরান"
                        title="নিচে সরান"
                        className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-gray-200 bg-white text-gray-500 transition-colors hover:border-[#176B45]/30 hover:bg-[#176B45]/5 hover:text-[#176B45] disabled:cursor-not-allowed disabled:opacity-35"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </td>

                {/* Article */}
                <td className="px-4 py-4">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <Link
                      href={`/articles/${article.articleId}`}
                      className="relative h-[58px] w-[76px] shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-gray-100"
                    >
                      <img
                        src={article.thumbnail}
                        alt={article.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </Link>

                    <div className="min-w-0 max-w-[330px]">
                      <Link
                        href={`/articles/${article.articleId}`}
                        className="line-clamp-2 text-[13px] font-semibold leading-5 text-gray-800 transition-colors group-hover:text-[#176B45]"
                      >
                        {article.title}
                      </Link>

                      <p className="mt-1.5 truncate text-[11px] text-gray-400">
                        {article.author?.fullName || "লেখক নির্ধারিত নয়"}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Category */}
                <td className="px-4 py-4">
                  <span className="inline-flex max-w-[150px] items-center rounded-lg border border-gray-100 bg-gray-50 px-2.5 py-1.5 text-xs font-medium text-gray-600">
                    <span className="truncate">
                      {article.category?.name || "—"}
                    </span>
                  </span>
                </td>

                {/* Status */}
                <td className="px-4 py-4">
                  <span
                    className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[10px] font-semibold ${statusStyles[article.status]}`}
                  >
                    {statusLabels[article.status]}
                  </span>
                </td>

                {/* Views */}
                <td className="px-4 py-4">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold tabular-nums text-gray-700">
                    <Eye className="h-4 w-4 text-gray-400" />
                    {toBanglaNumber(article.views)}
                  </div>
                </td>

                {/* Published date */}
                <td className="px-4 py-4">
                  <div className="flex min-w-[160px] items-center gap-2.5">
                    <CalendarDays className="h-4 w-4 shrink-0 text-[#176B45]" />
                    <p className="whitespace-nowrap text-xs font-semibold text-gray-700">
                      {formatBanglaDate(article.publishedAt ?? article.createdAt)}
                    </p>
                  </div>
                </td>

                {/* Actions */}
                <td className="px-5 py-4 text-right">
                  <div className="inline-flex items-center justify-end gap-1.5">
                    <Link
                      href={`/articles/${article.articleId}`}
                      aria-label="বিস্তারিত দেখুন"
                      title="বিস্তারিত দেখুন"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-transparent text-gray-400 transition-all duration-200 hover:border-gray-200 hover:bg-white hover:text-[#176B45] hover:shadow-sm"
                    >
                      <Eye className="h-4 w-4" />
                    </Link>

                    <Link
                      href={`/articles/edit/${article.articleId}`}
                      aria-label="সম্পাদনা করুন"
                      title="সম্পাদনা করুন"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-transparent text-gray-400 transition-all duration-200 hover:border-gray-200 hover:bg-white hover:text-[#176B45] hover:shadow-sm"
                    >
                      <Edit3 className="h-4 w-4" />
                    </Link>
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
