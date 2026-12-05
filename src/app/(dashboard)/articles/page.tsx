"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FileText,
  Plus,
  RefreshCw,
  TrendingUp,
  Zap,
  Star,
  Newspaper,
  ArrowUpRight,
} from "lucide-react";

import {
  useDeleteArticle,
  useGetAllArticlesForAdmin,
  useUpdateArticleFields,
} from "@/hooks/article.hook";

import ArticleFilters from "@/components/modules/admin/article/article-filters";
import ArticleTable from "@/components/modules/admin/article/article-table";
import ArticlePagination from "@/components/modules/admin/article/article-pagination";
import ArticleDeleteDialog from "@/components/modules/admin/article/article-delete-dialog";

import type { ArticleStatus, IArticle, IArticleQueryParams } from "@/types";

function toBanglaNumber(value: number | string | undefined | null): string {
  const num = Number(value ?? 0);
  if (Number.isNaN(num)) return "০";

  return new Intl.NumberFormat("bn-BD", {
    useGrouping: false,
  }).format(num);
}

export default function ArticlesPage() {
  const [filters, setFilters] = useState<IArticleQueryParams>({
    page: 1,
    limit: 10,
  });

  const [selectedArticle, setSelectedArticle] = useState<IArticle | null>(null);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const { data, isLoading, refetch, isFetching } =
    useGetAllArticlesForAdmin(filters);

  const deleteMutation = useDeleteArticle();
  const updateFieldsMutation = useUpdateArticleFields();

  const handleStatusChange = (article: IArticle, status: ArticleStatus) => {
    if (article.status === status) return;

    updateFieldsMutation.mutate({
      articleId: article.articleId,
      payload: { status },
    });
  };

  const handleFlagChange = (
    article: IArticle,
    flag: "isBreaking" | "isFeatured",
    value: boolean,
  ) => {
    if (article[flag] === value) return;

    updateFieldsMutation.mutate({
      articleId: article.articleId,
      payload: { [flag]: value },
    });
  };

  const handleDelete = () => {
    if (!selectedArticle) return;

    deleteMutation.mutate(selectedArticle.articleId, {
      onSuccess: () => {
        setIsDeleteOpen(false);
        setSelectedArticle(null);
      },
    });
  };

  const articles = data?.articles ?? [];
  const meta = data?.meta;

  const breakingCount = articles.filter((article) => article.isBreaking).length;
  const featuredCount = articles.filter((article) => article.isFeatured).length;

  const stats = [
    {
      label: "মোট সংবাদ",
      value: toBanglaNumber(meta?.total),
      description: "সিস্টেমে থাকা সকল সংবাদ",
      icon: Newspaper,
      iconColor: "text-[#176B45]",
      iconBg: "bg-[#176B45]/10",
      accent: "bg-[#176B45]",
    },
    {
      label: "বর্তমান ফলাফল",
      value: toBanglaNumber(articles.length),
      description: "এই পৃষ্ঠার সংবাদ সংখ্যা",
      icon: FileText,
      iconColor: "text-blue-600",
      iconBg: "bg-blue-50",
      accent: "bg-blue-500",
    },
    {
      label: "ব্রেকিং নিউজ",
      value: toBanglaNumber(breakingCount),
      description: "বর্তমান ফলাফলে ব্রেকিং সংবাদ",
      icon: Zap,
      iconColor: "text-red-600",
      iconBg: "bg-red-50",
      accent: "bg-red-500",
    },
    {
      label: "ফিচার্ড সংবাদ",
      value: toBanglaNumber(featuredCount),
      description: "বর্তমান ফলাফলে ফিচার্ড সংবাদ",
      icon: Star,
      iconColor: "text-[#C58A00]",
      iconBg: "bg-[#F5C542]/20",
      accent: "bg-[#F5C542]",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F7F9F7] p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-7">
        {/* Page Header */}
        <div className="overflow-hidden rounded-2xl border border-[#DCE7DF] bg-white shadow-sm">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#104B34] via-[#145C40] to-[#176B45] px-6 py-6 sm:px-8 sm:py-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              {/* Heading Content */}
              <div className="flex items-start gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-[#F5B82E]">
                  <Newspaper className="size-5" />
                </div>

                <div className="min-w-0">
                  <p className="mb-1 text-xs font-semibold tracking-wide text-[#F5B82E]">
                    সম্পাদকীয় ব্যবস্থাপনা
                  </p>

                  <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                    সংবাদ ব্যবস্থাপনা
                  </h1>

                  <p className="mt-2 max-w-xl text-xs leading-6 text-white/75 sm:text-sm">
                    আপনার সংবাদ তৈরি, সম্পাদনা, পরিচালনা এবং প্রকাশনার কার্যক্রম
                    সহজেই সম্পন্ন করুন।
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => refetch()}
                  disabled={isFetching}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 text-sm font-medium text-white transition-colors hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <RefreshCw
                    className={`size-4 ${isFetching ? "animate-spin" : ""}`}
                  />
                  রিফ্রেশ
                </button>

                <Link
                  href="/articles/create"
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#F5B82E] px-4 text-sm font-semibold text-[#173B2A] transition-colors hover:bg-[#E8AA1D]"
                >
                  <Plus className="size-4" />
                  নতুন সংবাদ তৈরি করুন
                  <ArrowUpRight className="size-4 opacity-80" />
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Information Bar */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E8EEE9] bg-white px-6 py-3 sm:px-8">
            <div className="flex items-center gap-2 text-xs text-[#68766D]">
              <span className="size-2 rounded-full bg-[#176B45]" />
              সকল সংবাদ এক জায়গা থেকে পরিচালনা করুন
            </div>

            <div className="flex items-center gap-2 text-xs text-[#68766D]">
              <span className="size-2 rounded-full bg-[#F5B82E]" />
              সংবাদ তৈরি, সম্পাদনা ও প্রকাশনা
            </div>
          </div>
        </div>

        {/* Brand Accent */}
        <div className="h-[3px] w-full overflow-hidden rounded-full bg-gray-200">
          <div className="h-full w-24 rounded-full bg-[#176B45]" />
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="group relative overflow-hidden rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#176B45]/20 hover:shadow-lg hover:shadow-gray-200/50"
              >
                <div className="absolute right-0 top-0 h-20 w-20 translate-x-8 -translate-y-8 rounded-full bg-[#2976532f] transition-transform duration-300 group-hover:scale-150" />

                <div className="relative flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-500">
                      {stat.label}
                    </p>

                    <p className="mt-3 text-3xl font-bold tracking-tight text-gray-900">
                      {stat.value}
                    </p>
                  </div>

                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.iconBg}`}
                  >
                    <Icon className={`h-5 w-5 ${stat.iconColor}`} />
                  </div>
                </div>

                <p className="relative mt-3 text-xs text-gray-400">
                  {stat.description}
                </p>

                <div
                  className={`absolute bottom-0 left-0 h-[3px] w-0 transition-all duration-300 group-hover:w-full ${stat.accent}`}
                />
              </div>
            );
          })}
        </div>

        {/* Filters */}
        <div className="rounded-2xl border border-gray-200/80 bg-white p-4 shadow-sm md:p-5">
          <div className="mb-4 flex items-center gap-3">
            <div className="h-5 w-1 rounded-full bg-[#F5C542]" />
            <h2 className="text-sm font-semibold text-gray-900">
              সংবাদ ফিল্টার
            </h2>
          </div>

          <ArticleFilters filters={filters} onChange={setFilters} />
        </div>

        {/* Articles Table */}
        <div className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-sm">
          <div className="flex flex-col gap-3 border-b border-gray-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between md:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#176B45]/10">
                <FileText className="h-5 w-5 text-[#176B45]" />
              </div>

              <div>
                <h2 className="font-semibold text-gray-900">সকল সংবাদ</h2>
                <p className="mt-1 text-xs text-gray-500">
                  প্রকাশিত ও সংরক্ষিত সংবাদসমূহ পরিচালনা করুন।
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start rounded-full border border-[#176B45]/10 bg-[#176B45]/5 px-3.5 py-2 sm:self-center">
              <span className="h-2 w-2 rounded-full bg-[#176B45]" />
              <span className="text-xs font-semibold text-[#176B45]">
                {toBanglaNumber(meta?.total)}টি সংবাদ
              </span>
            </div>
          </div>

          <ArticleTable
            articles={articles}
            isLoading={isLoading}
            updatingArticleId={
              updateFieldsMutation.isPending
                ? (updateFieldsMutation.variables?.articleId ?? null)
                : null
            }
            onStatusChange={handleStatusChange}
            onFlagChange={handleFlagChange}
            onDelete={(article) => {
              setSelectedArticle(article);
              setIsDeleteOpen(true);
            }}
          />

          {meta && (
            <div className="border-t border-gray-100 bg-gray-50/50">
              <ArticlePagination
                page={meta.page}
                totalPages={meta.totalPages}
                total={meta.total}
                limit={meta.limit}
                onPageChange={(page) =>
                  setFilters((previous) => ({
                    ...previous,
                    page,
                  }))
                }
              />
            </div>
          )}
        </div>

        {/* Delete Dialog */}
        <ArticleDeleteDialog
          article={selectedArticle}
          isOpen={isDeleteOpen}
          isDeleting={deleteMutation.isPending}
          onClose={() => {
            setIsDeleteOpen(false);
            setSelectedArticle(null);
          }}
          onConfirm={handleDelete}
        />
      </div>
    </div>
  );
}
