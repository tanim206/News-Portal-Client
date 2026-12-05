"use client";

import { useEffect, useRef, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  RotateCcw,
  ChevronDown,
  Check,
} from "lucide-react";

import { useGetAllCategories } from "@/hooks/category.hook";

import type { ArticleStatus, IArticleQueryParams, NewsType } from "@/types";

interface ArticleFiltersProps {
  filters: IArticleQueryParams;
  onChange: (filters: IArticleQueryParams) => void;
}

interface ComboBoxOption {
  label: string;
  value: string;
}

interface ComboBoxProps {
  label: string;
  value: string;
  options: ComboBoxOption[];
  onChange: (value: string) => void;
  disabled?: boolean;
}

const newsTypes: NewsType[] = [
  "REGULAR",
  "BREAKING",
  "FEATURE",
  "ANALYSIS",
  "INTERVIEW",
  "REPORT",
  "PHOTO",
  "VIDEO",
];

const labelClass = "mb-2 block text-xs font-semibold text-gray-600";

function ComboBox({
  label,
  value,
  options,
  onChange,
  disabled = false,
}: ComboBoxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption =
    options.find((option) => option.value === value) ?? options[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative min-w-0">
      <label className={labelClass}>{label}</label>

      {/* Dropdown Trigger */}
      <button
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((previous) => !previous)}
        className={`
          flex h-11 w-full items-center justify-between gap-3
          rounded-xl border bg-white px-3.5 text-left text-sm
          outline-none transition-all duration-200
          disabled:cursor-not-allowed disabled:bg-gray-50
          disabled:text-gray-400
          ${
            isOpen
              ? "border-[#176B45] shadow-[0_0_0_3px_rgba(23,107,69,0.10),0_5px_15px_rgba(23,107,69,0.06)]"
              : "border-gray-200 shadow-sm hover:border-[#176B45]/40 hover:shadow-md"
          }
        `}
      >
        <span
          className={`truncate ${
            selectedOption?.value === "" ? "text-gray-500" : "text-gray-700"
          }`}
        >
          {disabled && !selectedOption?.value
            ? "লোড হচ্ছে..."
            : selectedOption?.label}
        </span>

        <ChevronDown
          className={`h-4 w-4 shrink-0 text-gray-400 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-[#176B45]" : ""
          }`}
        />
      </button>

      {/* Custom Dropdown Menu */}
      {isOpen && !disabled && (
        <div className="absolute left-0 top-[calc(100%+8px)] z-50 w-full min-w-[190px] animate-in fade-in slide-in-from-top-1 duration-150">
          <div className="overflow-hidden rounded-xl border border-gray-200/90 bg-white p-1.5 shadow-[0_12px_35px_rgba(0,0,0,0.12)]">
            <div
              role="listbox"
              aria-label={label}
              className="max-h-60 space-y-0.5 overflow-y-auto overscroll-contain"
            >
              {options.map((option) => {
                const isSelected = option.value === value;

                return (
                  <button
                    key={option.value}
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onChange(option.value);
                      setIsOpen(false);
                    }}
                    className={`
                      flex min-h-10 w-full items-center justify-between
                      gap-3 rounded-lg px-3 py-2.5 text-left
                      text-sm transition-colors duration-150
                      ${
                        isSelected
                          ? "bg-[#176B45]/10 font-semibold text-[#176B45]"
                          : "text-gray-600 hover:bg-gray-50 hover:text-[#176B45]"
                      }
                    `}
                  >
                    <span className="truncate">{option.label}</span>

                    {isSelected && (
                      <Check className="h-4 w-4 shrink-0 text-[#176B45]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ArticleFilters({
  filters,
  onChange,
}: ArticleFiltersProps) {
  const { data: categoryData, isLoading: categoriesLoading } =
    useGetAllCategories({ page: 1, limit: 100 });

  const updateFilter = (
    key: keyof IArticleQueryParams,
    value: string | boolean | undefined,
  ) => {
    onChange({
      ...filters,
      [key]: value,
      page: 1,
    });
  };

  const clearFilters = () => {
    onChange({
      page: 1,
      limit: filters.limit || 10,
    });
  };

  const hasFilters = Boolean(
    filters.search ||
    filters.status ||
    filters.categoryId ||
    filters.division ||
    filters.district ||
    filters.language ||
    filters.newsType ||
    filters.isBreaking !== undefined ||
    filters.isFeatured !== undefined,
  );

  const filterCount = [
    filters.search,
    filters.status,
    filters.categoryId,
    filters.division,
    filters.district,
    filters.language,
    filters.newsType,
    filters.isBreaking !== undefined ? filters.isBreaking : undefined,
    filters.isFeatured !== undefined ? filters.isFeatured : undefined,
  ].filter((value) => value !== undefined && value !== "").length;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#176B45]/10">
            <SlidersHorizontal className="h-5 w-5 text-[#176B45]" />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              সংবাদ ফিল্টার
            </h3>
            <p className="mt-0.5 text-xs text-gray-400">
              প্রয়োজন অনুযায়ী সংবাদ খুঁজে নিন।
            </p>
          </div>
        </div>

        {hasFilters && (
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-[#F5C542]/20 px-3 py-1.5 text-xs font-semibold text-[#856000]">
              {filterCount}টি ফিল্টার সক্রিয়
            </span>

            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold text-red-500 transition hover:bg-red-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              সব মুছুন
            </button>
          </div>
        )}
      </div>

      {/* Search */}
      <div>
        <label className={labelClass}>সংবাদ খুঁজুন</label>

        <div className="group relative">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400 transition-colors group-focus-within:text-[#176B45]" />

          <input
            value={filters.search || ""}
            onChange={(event) =>
              updateFilter("search", event.target.value || undefined)
            }
            placeholder="সংবাদের শিরোনাম, বিবরণ অথবা ট্যাগ দিয়ে খুঁজুন..."
            className="h-11 w-full rounded-xl border border-gray-200 bg-white pl-10 pr-4 text-sm text-gray-700 shadow-sm outline-none transition-all duration-200 placeholder:text-gray-400 hover:border-[#176B45]/40 hover:shadow-md focus:border-[#176B45] focus:shadow-[0_0_0_3px_rgba(23,107,69,0.10),0_5px_15px_rgba(23,107,69,0.06)]"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <ComboBox
          label="সংবাদের অবস্থা"
          value={filters.status || ""}
          onChange={(value) =>
            updateFilter(
              "status",
              (value || undefined) as ArticleStatus | undefined,
            )
          }
          options={[
            { label: "সকল অবস্থা", value: "" },
            { label: "খসড়া", value: "DRAFT" },
            { label: "অনুমোদনের অপেক্ষায়", value: "PENDING" },
            { label: "প্রকাশিত", value: "PUBLISHED" },
            { label: "সংরক্ষিত", value: "ARCHIVED" },
          ]}
        />

        <ComboBox
          label="সংবাদের বিভাগ"
          value={filters.categoryId || ""}
          disabled={categoriesLoading}
          onChange={(value) => updateFilter("categoryId", value || undefined)}
          options={[
            {
              label: categoriesLoading ? "লোড হচ্ছে..." : "সকল বিভাগ",
              value: "",
            },
            ...(categoryData?.categories?.map((category) => ({
              label: category.name,
              value: category.categoryId,
            })) ?? []),
          ]}
        />

        <ComboBox
          label="সংবাদের ধরন"
          value={filters.newsType || ""}
          onChange={(value) =>
            updateFilter(
              "newsType",
              (value || undefined) as NewsType | undefined,
            )
          }
          options={[
            { label: "সকল ধরন", value: "" },
            { label: "সাধারণ সংবাদ", value: "REGULAR" },
            { label: "ব্রেকিং নিউজ", value: "BREAKING" },
            { label: "ফিচার", value: "FEATURE" },
            { label: "বিশ্লেষণ", value: "ANALYSIS" },
            { label: "সাক্ষাৎকার", value: "INTERVIEW" },
            { label: "প্রতিবেদন", value: "REPORT" },
            { label: "ছবির সংবাদ", value: "PHOTO" },
            { label: "ভিডিও সংবাদ", value: "VIDEO" },
          ]}
        />

        <ComboBox
          label="ভাষা নির্বাচন"
          value={filters.language || ""}
          onChange={(value) => updateFilter("language", value || undefined)}
          options={[
            { label: "সকল ভাষা", value: "" },
            { label: "বাংলা", value: "bn" },
            { label: "English", value: "en" },
          ]}
        />

        <ComboBox
          label="ব্রেকিং নিউজ"
          value={
            filters.isBreaking === undefined ? "" : String(filters.isBreaking)
          }
          onChange={(value) =>
            updateFilter(
              "isBreaking",
              value === "" ? undefined : value === "true",
            )
          }
          options={[
            { label: "সব সংবাদ", value: "" },
            { label: "শুধু ব্রেকিং নিউজ", value: "true" },
            { label: "ব্রেকিং নয়", value: "false" },
          ]}
        />

        <ComboBox
          label="ফিচার্ড সংবাদ"
          value={
            filters.isFeatured === undefined ? "" : String(filters.isFeatured)
          }
          onChange={(value) =>
            updateFilter(
              "isFeatured",
              value === "" ? undefined : value === "true",
            )
          }
          options={[
            { label: "সব সংবাদ", value: "" },
            { label: "শুধু ফিচার্ড সংবাদ", value: "true" },
            { label: "ফিচার্ড নয়", value: "false" },
          ]}
        />
      </div>

      {/* Footer */}
      <div className="flex flex-col gap-2 border-t border-gray-100 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-5 text-gray-400">
          শিরোনাম, বিবরণ, কনটেন্ট অথবা ট্যাগ দিয়ে সংবাদ অনুসন্ধান করুন।
        </p>

        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F5C542]" />
          <span className="text-xs font-medium text-gray-500">
            সহজে সংবাদ খুঁজুন ও পরিচালনা করুন
          </span>
        </div>
      </div>
    </div>
  );
}
