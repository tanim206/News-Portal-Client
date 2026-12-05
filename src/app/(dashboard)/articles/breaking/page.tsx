"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Flame,
  Loader2,
  Plus,
  RefreshCw,
} from "lucide-react";

import {
  useGetAllArticlesForAdmin,
  useReorderBreakingNews,
} from "@/hooks/article.hook";

import BreakingNewsTable from "@/components/modules/admin/article/breaking-news-table";

import type { IArticle } from "@/types";

function toBanglaNumber(value: number | string | undefined | null): string {
  const num = Number(value ?? 0);

  if (Number.isNaN(num)) return "০";

  return new Intl.NumberFormat("bn-BD", {
    useGrouping: false,
  }).format(num);
}

export default function BreakingNewsAdminPage() {
  const { data, isLoading, refetch, isFetching } = useGetAllArticlesForAdmin({
    page: 1,
    limit: 100,
    isBreaking: true,
    sortBy: "breaking",
  });

  const reorderMutation = useReorderBreakingNews();

  // Keep a local copy while moving rows so the UI responds immediately.
  const [articles, setArticles] = useState<IArticle[]>([]);

  useEffect(() => {
    setArticles(data?.articles ?? []);
  }, [data?.articles]);

  const handleMove = (articleId: string, direction: "up" | "down") => {
    if (reorderMutation.isPending) return;

    const currentIndex = articles.findIndex(
      (article) => article.articleId === articleId,
    );

    if (currentIndex < 0) return;

    const targetIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;

    if (targetIndex < 0 || targetIndex >= articles.length) return;

    const nextArticles = [...articles];
    [nextArticles[currentIndex], nextArticles[targetIndex]] = [
      nextArticles[targetIndex],
      nextArticles[currentIndex],
    ];

    setArticles(nextArticles);

    reorderMutation.mutate(
      nextArticles.map((article) => article.articleId),
      {
        onError: () => {
          // Restore the last saved server order when the request fails.
          setArticles(data?.articles ?? []);
        },
      },
    );
  };

  const totalBreaking = data?.meta.total ?? articles.length;

  return (
    <div className="min-h-screen bg-[#F7F9F7] p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-7">
        {/* Page Header */}
        <div className="overflow-hidden rounded-2xl border border-[#DCE7DF] bg-white shadow-sm">
          <div className="bg-gradient-to-r from-[#104B34] via-[#145C40] to-[#176B45] px-6 py-6 sm:px-8 sm:py-7">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-start gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-[#F5B82E]">
                  <Flame className="size-5" />
                </div>

                <div className="min-w-0">
                  <p className="mb-1 text-xs font-semibold tracking-wide text-[#F5B82E]">
                    সম্পাদকীয় ব্যবস্থাপনা
                  </p>

                  <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                    ব্রেকিং নিউজ ব্যবস্থাপনা
                  </h1>

                  <p className="mt-2 max-w-2xl text-xs leading-6 text-white/75 sm:text-sm">
                    ব্রেকিং নিউজের ক্রম উপরে-নিচে সাজান। পরিবর্তন স্বয়ংক্রিয়ভাবে
                    সংরক্ষিত হবে এবং হোম পেজের টিকারে সেই ক্রমেই দেখা যাবে।
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => refetch()}
                  disabled={isFetching || reorderMutation.isPending}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 text-sm font-medium text-white transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <RefreshCw
                    className={`size-4 ${
                      isFetching || reorderMutation.isPending
                        ? "animate-spin"
                        : ""
                    }`}
                  />
                  রিফ্রেশ
                </button>

                <Link
                  href="/articles/create"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#F5B82E] px-4 text-sm font-semibold text-[#173B2A] transition-colors hover:bg-[#E8AA1D]"
                >
                  <Plus className="size-4" />
                  ক্রিয়েট আর্টিকেল
                  <ArrowUpRight className="size-4 opacity-80" />
                </Link>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E8EEE9] bg-white px-6 py-3 sm:px-8">
            <div className="flex items-center gap-2 text-xs text-[#68766D]">
              <span className="size-2 rounded-full bg-red-500" />
              টিকারে দেখানো ব্রেকিং নিউজ
            </div>

            <div className="flex items-center gap-2 text-xs text-[#68766D]">
              <span className="size-2 rounded-full bg-[#F5B82E]" />
              উপরের নিচের তীর চিহ্ন দিয়ে ক্রম পরিবর্তন করুন
            </div>
          </div>
        </div>

        {/* Brand Accent */}
        <div className="h-[3px] w-full overflow-hidden rounded-full bg-gray-200">
          <div className="h-full w-24 rounded-full bg-red-500" />
        </div>

        {/* Breaking News Table */}
        <div className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-gray-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between md:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50">
                <Flame className="h-5 w-5 text-red-500" />
              </div>

              <div>
                <h2 className="font-semibold text-gray-900">
                  ব্রেকিং নিউজের তালিকা
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  সারির ক্রম পরিবর্তন করলে হোম পেজের টিকার ক্রমও পরিবর্তিত হবে।
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start rounded-full border border-red-200/60 bg-red-50 px-3.5 py-2 sm:self-center">
              {reorderMutation.isPending ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin text-red-500" />
              ) : (
                <span className="h-2 w-2 rounded-full bg-red-500" />
              )}
              <span className="text-xs font-semibold text-red-600">
                {toBanglaNumber(totalBreaking)}টি ব্রেকিং নিউজ
              </span>
            </div>
          </div>

          <BreakingNewsTable
            articles={articles}
            isLoading={isLoading}
            isReordering={reorderMutation.isPending}
            onMove={handleMove}
          />

          {!isLoading && articles.length > 0 && (
            <div className="border-t border-gray-100 bg-gray-50/50 px-5 py-4 text-xs text-gray-500 md:px-6">
              ব্রেকিং নিউজের ক্রম সংরক্ষিত হয়েছে। সর্বোচ্চ{" "}
              {toBanglaNumber(100)}টি ব্রেকিং নিউজ এই পৃষ্ঠা থেকে সাজানো যাবে।
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
