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
  ChevronDown,
  Check,
  FileText,
  CalendarDays,
  Clock3,
} from "lucide-react";

import type { ArticleStatus, IArticle } from "@/types";
import { useGetMe } from "@/hooks";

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

/* Status Dropdown */
function StatusSelect({
  status,
  disabled,
  onChange,
}: {
  status: ArticleStatus;
  disabled: boolean;
  onChange: (status: ArticleStatus) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [isOpen]);

  return (
    <div ref={containerRef} className="relative inline-block">
      <button
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((previous) => !previous)}
        className={`inline-flex h-9 min-w-[118px] items-center justify-between gap-2 rounded-xl border px-3 text-xs font-semibold outline-none transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${
          statusStyles[status]
        } ${isOpen ? "ring-4 ring-[#176B45]/10" : "hover:shadow-sm"}`}
      >
        <span>{statusLabels[status]}</span>

        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-[calc(100%+7px)] z-40 w-44 animate-in fade-in slide-in-from-top-1 duration-150">
          <div className="rounded-xl border border-gray-200 bg-white p-1.5 shadow-[0_12px_30px_rgba(0,0,0,0.12)]">
            {statusOptions.map((option) => {
              const selected = status === option;

              return (
                <button
                  key={option}
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => {
                    onChange(option);
                    setIsOpen(false);
                  }}
                  className={`flex min-h-9 w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors ${
                    selected
                      ? "bg-[#176B45]/10 font-semibold text-[#176B45]"
                      : "text-gray-600 hover:bg-gray-50 hover:text-[#176B45]"
                  }`}
                >
                  {statusLabels[option]}

                  {selected && <Check className="h-3.5 w-3.5 text-[#176B45]" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export default function ArticleTable({
  articles,
  isLoading,
  updatingArticleId,
  onDelete,
  onStatusChange,
  onFlagChange,
}: ArticleTableProps) {
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  // Only SUPER_ADMIN is allowed to delete articles (ADMIN gets 403 from API).
  const { data: meData } = useGetMe();
  const canDelete = meData?.data?.role === "SUPER_ADMIN";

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

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, [openMenuId]);

  if (isLoading) {
    return (
      <div className="space-y-3 p-5">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="flex items-center gap-4 rounded-xl border border-gray-100 p-4"
          >
            <div className="h-12 w-16 animate-pulse rounded-xl bg-gray-100" />

            <div className="flex-1 space-y-2">
              <div className="h-3 w-2/3 animate-pulse rounded-full bg-gray-100" />
              <div className="h-2.5 w-1/3 animate-pulse rounded-full bg-gray-100" />
            </div>

            <div className="hidden h-8 w-24 animate-pulse rounded-lg bg-gray-100 sm:block" />
          </div>
        ))}
      </div>
    );
  }

  if (!articles.length) {
    return (
      <div className="flex min-h-[320px] flex-col items-center justify-center px-6 py-12 text-center">
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#176B45]/10">
          <FileText className="h-7 w-7 text-[#176B45]" />
        </div>

        <h3 className="text-base font-bold text-gray-800">
          কোনো সংবাদ পাওয়া যায়নি
        </h3>

        <p className="mt-2 max-w-sm text-sm leading-6 text-gray-400">
          আপনার অনুসন্ধান বা ফিল্টার পরিবর্তন করে পুনরায় চেষ্টা করুন।
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1100px] border-collapse text-left">
        <thead>
          <tr className="border-b border-gray-100 bg-[#F8FAF9]">
            <th className="w-[30%] px-6 py-4">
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
                বিশেষ চিহ্ন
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

        <tbody ref={menuContainerRef} className="divide-y divide-gray-100">
          {articles.map((article) => {
            const updating = updatingArticleId === article.articleId;
            const menuOpen = openMenuId === article.articleId;

            const publishedDate = article.createdAt;
            const updatedDate = article.updatedAt || article.createdAt;

            return (
              <tr
                key={article.articleId}
                className={`group transition-colors duration-200 hover:bg-[#F8FAF9] ${
                  updating ? "opacity-60" : ""
                }`}
              >
                {/* Article */}
                <td className="px-6 py-4">
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="relative h-[58px] w-[76px] shrink-0 overflow-hidden rounded-xl border border-gray-100 bg-gray-100">
                      <img
                        src={article.thumbnail}
                        alt={article.title}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    <div className="min-w-0 max-w-[310px]">
                      <p className="line-clamp-2 text-[13px] font-semibold leading-5 text-gray-800 transition-colors group-hover:text-[#176B45]">
                        {article.title}
                      </p>

                      <p className="mt-1.5 truncate text-[11px] text-gray-400">
                        {article.author?.fullName || "লেখক নির্ধারিত নয়"}
                      </p>
                    </div>

                    {updating && (
                      <Loader2 className="h-4 w-4 shrink-0 animate-spin text-[#176B45]" />
                    )}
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
                  <StatusSelect
                    status={article.status}
                    disabled={updating}
                    onChange={(status) => onStatusChange(article, status)}
                  />
                </td>

                {/* Flags */}
                <td className="px-4 py-4">
                  <div className="flex flex-col items-start gap-1.5">
                    <button
                      type="button"
                      disabled={updating}
                      onClick={() =>
                        onFlagChange(article, "isBreaking", !article.isBreaking)
                      }
                      title="ব্রেকিং নিউজ টগল করুন"
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${
                        article.isBreaking
                          ? "border-red-200 bg-red-50 text-red-600"
                          : "border-gray-200 bg-white text-gray-400 hover:border-red-200 hover:bg-red-50 hover:text-red-500"
                      }`}
                    >
                      <Flame className="h-3 w-3" />
                      ব্রেকিং
                    </button>

                    <button
                      type="button"
                      disabled={updating}
                      onClick={() =>
                        onFlagChange(article, "isFeatured", !article.isFeatured)
                      }
                      title="ফিচার্ড সংবাদ টগল করুন"
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${
                        article.isFeatured
                          ? "border-[#F5C542]/50 bg-[#F5C542]/15 text-[#9A7100]"
                          : "border-gray-200 bg-white text-gray-400 hover:border-[#F5C542]/50 hover:bg-[#F5C542]/10 hover:text-[#9A7100]"
                      }`}
                    >
                      <Star className="h-3 w-3" />
                      ফিচার্ড
                    </button>
                  </div>
                </td>

                {/* Views */}
                <td className="px-4 py-4">
                  <div className="inline-flex items-center gap-2 text-sm font-semibold tabular-nums text-gray-700">
                    <Eye className="h-4 w-4 text-gray-400" />
                    {toBanglaNumber(article.views)}
                  </div>
                </td>

                {/* Published & Updated Dates */}
                <td className="px-4 py-4">
                  <div className="min-w-[180px] space-y-2">
                    <div className="flex items-center gap-2.5">
                      <CalendarDays className="h-4 w-4 shrink-0 text-[#176B45]" />
                      <p className="whitespace-nowrap text-xs font-semibold text-gray-700">
                        {formatBanglaDate(publishedDate)}
                      </p>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <Clock3 className="h-4 w-4 shrink-0 text-[#B58A16]" />
                      <p className="whitespace-nowrap text-xs font-medium text-gray-500">
                        {formatBanglaDate(updatedDate)}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Actions */}
                <td className="px-5 py-4 text-right">
                  <div className="relative inline-flex justify-end">
                    <button
                      type="button"
                      disabled={updating}
                      aria-label="কার্যক্রম মেনু খুলুন"
                      aria-expanded={menuOpen}
                      onClick={() =>
                        setOpenMenuId((previous) =>
                          previous === article.articleId
                            ? null
                            : article.articleId,
                        )
                      }
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-50 ${
                        menuOpen
                          ? "border-[#176B45]/20 bg-[#176B45]/10 text-[#176B45]"
                          : "border-transparent text-gray-400 hover:border-gray-200 hover:bg-white hover:text-[#176B45] hover:shadow-sm"
                      }`}
                    >
                      <MoreVertical className="h-4 w-4" />
                    </button>

                    {menuOpen && (
                      <div
                        role="menu"
                        className="absolute right-0 top-11 z-30 w-48 animate-in fade-in slide-in-from-top-1 rounded-xl border border-gray-200 bg-white p-1.5 text-left shadow-[0_12px_30px_rgba(0,0,0,0.12)] duration-150"
                      >
                        <Link
                          href={`/articles/${article.articleId}`}
                          role="menuitem"
                          onClick={() => setOpenMenuId(null)}
                          className="flex min-h-10 items-center gap-3 rounded-lg px-3 py-2 text-xs font-medium text-gray-600 transition-colors hover:bg-[#176B45]/5 hover:text-[#176B45]"
                        >
                          <Eye className="h-4 w-4 text-gray-400" />
                          বিস্তারিত দেখুন
                        </Link>

                        <Link
                          href={`/articles/edit/${article.articleId}`}
                          role="menuitem"
                          onClick={() => setOpenMenuId(null)}
                          className="flex min-h-10 items-center gap-3 rounded-lg px-3 py-2 text-xs font-medium text-gray-600 transition-colors hover:bg-[#176B45]/5 hover:text-[#176B45]"
                        >
                          <Edit3 className="h-4 w-4 text-[#176B45]" />
                          সম্পাদনা করুন
                        </Link>

                        {canDelete && (
                          <>
                            <div className="my-1.5 border-t border-gray-100" />

                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => {
                                setOpenMenuId(null);
                                onDelete(article);
                              }}
                              className="flex min-h-10 w-full items-center gap-3 rounded-lg px-3 py-2 text-xs font-medium text-red-600 transition-colors hover:bg-red-50"
                            >
                              <Trash2 className="h-4 w-4" />
                              মুছে ফেলুন
                            </button>
                          </>
                        )}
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
