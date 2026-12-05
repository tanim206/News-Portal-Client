"use client";

import { ImagePlus, Loader2, X } from "lucide-react";
import type { ArticleStatus, IArticle } from "@/types";
import type { ArticleFormState, CategoryOption } from "./article-form.types";
import {
  inputClass,
  labelClass,
  prettyLabel,
  statusOptions,
} from "./article-form.constants";

type FieldSetter = <K extends keyof ArticleFormState>(
  key: K,
  value: ArticleFormState[K],
) => void;

function SidebarCard({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4 rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm shadow-gray-900/[0.03]">
      <div className="border-b border-gray-100 pb-3">
        <h2 className="text-sm font-bold text-[#104B34]">{title}</h2>
        {description && (
          <p className="mt-1 text-xs leading-5 text-gray-500">{description}</p>
        )}
      </div>
      {children}
    </section>
  );
}

export function ThumbnailSection({
  preview,
  article,
  thumbnail,
  onSelect,
  onRemove,
  error,
}: {
  preview: string | null;
  article?: IArticle;
  thumbnail: File | null;
  onSelect: (file?: File) => void;
  onRemove: () => void;
  error?: string;
}) {
  return (
    <SidebarCard
      title="প্রধান ছবি *"
      description="সংবাদের জন্য একটি মানসম্মত প্রধান ছবি নির্বাচন করুন।"
    >
      <label className="group relative flex min-h-48 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-gray-200 bg-gray-50 text-center transition hover:border-[#176B45]/60 hover:bg-[#F5F8F5]">
        {preview ? (
          <>
            <img
              src={preview}
              alt="Article thumbnail preview"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <span className="absolute inset-0 flex items-center justify-center bg-black/45 text-sm font-semibold text-white opacity-0 transition group-hover:opacity-100">
              ছবি পরিবর্তন করুন
            </span>
          </>
        ) : (
          <div className="flex flex-col items-center px-4 py-8">
            <span className="mb-3 flex size-12 items-center justify-center rounded-xl bg-[#E9F3EC] text-[#176B45]">
              <ImagePlus className="size-6" />
            </span>
            <span className="text-sm font-semibold text-gray-700">
              প্রধান ছবি আপলোড করুন
            </span>
            <span className="mt-1 text-xs text-gray-400">
              PNG, JPG অথবা WEBP
            </span>
          </div>
        )}

        <input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={(event) => onSelect(event.target.files?.[0])}
        />
      </label>

      <p className="text-xs leading-5 text-gray-400">
        প্রস্তাবিত মাপ: ১২০০ × ৬৭৫ পিক্সেল, সর্বোচ্চ ৫MB।
      </p>

      {thumbnail && (
        <button
          type="button"
          onClick={onRemove}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-red-600 transition hover:text-red-700"
        >
          <X className="size-3.5" />
          নতুন নির্বাচিত ছবি সরান
        </button>
      )}

      {error && <p className="text-xs text-red-600">{error}</p>}
    </SidebarCard>
  );
}

export function PublishingSettingsSection({
  form,
  setField,
  categories,
  categoriesLoading,
  isBusy,
}: {
  form: ArticleFormState;
  setField: FieldSetter;
  categories: CategoryOption[];
  categoriesLoading: boolean;
  isBusy: boolean;
}) {
  return (
    <SidebarCard
      title="প্রকাশনা সেটিংস"
      description="বিভাগ, প্রকাশনার অবস্থা এবং বিশেষ গুরুত্ব নির্ধারণ করুন।"
    >
      <div>
        <label className={labelClass}>প্রধান বিভাগ *</label>
        <select
          value={form.categoryId}
          onChange={(event) => setField("categoryId", event.target.value)}
          disabled={isBusy}
          className={inputClass}
        >
          <option value="">
            {categoriesLoading ? "বিভাগ লোড হচ্ছে..." : "বিভাগ নির্বাচন করুন"}
          </option>

          {categories.map((category) => (
            <option key={category.categoryId} value={category.categoryId}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className={labelClass}>অতিরিক্ত বিভাগ</label>
        <div className="max-h-52 space-y-3 overflow-y-auto rounded-xl border border-gray-200 p-3">
          <p className="text-xs text-gray-500">
            {form.secondaryCategoryIds.length}টি বিভাগ নির্বাচিত
          </p>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => {
              const isSelected = form.secondaryCategoryIds.includes(
                category.categoryId,
              );

              return (
                <label
                  key={category.categoryId}
                  className={`flex cursor-pointer items-center gap-2 rounded-lg border px-2.5 py-2 text-xs transition ${
                    isSelected
                      ? "border-[#176B45]/30 bg-[#E9F3EC] text-[#176B45]"
                      : "border-gray-200 text-gray-600 hover:border-gray-300"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() =>
                      setField(
                        "secondaryCategoryIds",
                        isSelected
                          ? form.secondaryCategoryIds.filter(
                              (id) => id !== category.categoryId,
                            )
                          : [...form.secondaryCategoryIds, category.categoryId],
                      )
                    }
                    className="size-3.5 accent-[#176B45]"
                  />
                  {category.name}
                </label>
              );
            })}
          </div>

          <p className="text-xs leading-5 text-gray-400">
            সর্বোচ্চ ২০টি অতিরিক্ত বিভাগ নির্বাচন করা যাবে। প্রধান বিভাগটি এখানে
            নির্বাচন করবেন না।
          </p>
        </div>
      </div>

      <div>
        <label className={labelClass}>সংবাদের অবস্থা</label>
        <select
          value={form.status}
          onChange={(event) =>
            setField("status", event.target.value as ArticleStatus)
          }
          className={inputClass}
        >
          {statusOptions.map((status) => (
            <option key={status} value={status}>
              {prettyLabel(status)}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-4 border-t border-gray-100 pt-4">
        <label className="flex cursor-pointer items-center justify-between gap-3">
          <span>
            <span className="block text-sm font-semibold text-gray-800">
              ব্রেকিং নিউজ
            </span>
            <span className="mt-1 block text-xs leading-5 text-gray-500">
              ব্রেকিং নিউজ টিকারে দেখানো হবে।
            </span>
          </span>

          <input
            type="checkbox"
            checked={form.isBreaking}
            onChange={(event) => setField("isBreaking", event.target.checked)}
            className="size-4 shrink-0 accent-[#176B45]"
          />
        </label>

        <label className="flex cursor-pointer items-center justify-between gap-3">
          <span>
            <span className="block text-sm font-semibold text-gray-800">
              বিশেষ সংবাদ
            </span>
            <span className="mt-1 block text-xs leading-5 text-gray-500">
              হোমপেজে বিশেষভাবে দেখানো হবে।
            </span>
          </span>

          <input
            type="checkbox"
            checked={form.isFeatured}
            onChange={(event) => setField("isFeatured", event.target.checked)}
            className="size-4 shrink-0 accent-[#176B45]"
          />
        </label>
      </div>
    </SidebarCard>
  );
}

export function SubmitArticleButton({
  mode,
  isBusy,
  isPending,
  categoriesLoading,
}: {
  mode: "create" | "edit";
  isBusy: boolean;
  isPending: boolean;
  categoriesLoading: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={isBusy}
      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#176B45] px-5 text-sm font-bold text-white shadow-sm transition hover:bg-[#104B34] hover:shadow-md focus:outline-none focus:ring-4 focus:ring-[#176B45]/20 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {(isPending || (categoriesLoading && !isPending)) && (
        <Loader2 className="size-4 animate-spin" />
      )}

      {mode === "create" ? "সংবাদ তৈরি করুন" : "পরিবর্তন সংরক্ষণ করুন"}
    </button>
  );
}
