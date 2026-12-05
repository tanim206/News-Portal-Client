"use client";

import { Plus, X } from "lucide-react";
import type { ArticleLanguage, NewsType } from "@/types";

import type {
  ArticleFormState,
  RelatedArticleOption,
  DivisionOption,
  DistrictOption,
} from "./article-form.types";
import {
  inputClass,
  labelClass,
  newsTypeOptions,
  prettyLabel,
  textareaClass,
} from "./article-form.constants";
import ArticleContentEditor from "../article-content-editor";
import ArticleSocialLinksSection from "../article-social-links-section";

type FieldSetter = <K extends keyof ArticleFormState>(
  key: K,
  value: ArticleFormState[K],
) => void;

function SectionCard({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-5 rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm shadow-gray-900/[0.03] sm:p-6">
      <div className="border-b border-gray-100 pb-4">
        <h2 className="text-base font-bold tracking-tight text-[#104B34]">
          {title}
        </h2>
        {description && (
          <p className="mt-1.5 text-sm leading-6 text-gray-500">
            {description}
          </p>
        )}
      </div>
      {children}
    </section>
  );
}

export function EditorialSection({
  form,
  setField,
  errors,
}: {
  form: ArticleFormState;
  setField: FieldSetter;
  errors: Record<string, string>;
}) {
  return (
    <SectionCard
      title="সম্পাদনাগত তথ্য"
      description="সংবাদের শিরোনাম, সংক্ষিপ্ত বিবরণ এবং মূল সংবাদ লিখুন।"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div className="md:col-span-2">
          <label className={labelClass}>সংবাদের শিরোনাম *</label>
          <input
            value={form.title}
            onChange={(event) => setField("title", event.target.value)}
            placeholder="সংবাদের শিরোনাম লিখুন"
            className={inputClass}
          />
          {errors.title && (
            <p className="mt-1.5 text-xs text-red-600">{errors.title}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className={labelClass}>উপশিরোনাম</label>
          <input
            value={form.subtitle}
            onChange={(event) => setField("subtitle", event.target.value)}
            placeholder="প্রয়োজনে একটি উপশিরোনাম লিখুন"
            className={inputClass}
          />
        </div>

        <div className="md:col-span-2">
          <label className={labelClass}>সংক্ষিপ্ত বিবরণ *</label>
          <textarea
            value={form.excerpt}
            onChange={(event) => setField("excerpt", event.target.value)}
            rows={3}
            maxLength={500}
            placeholder="সংবাদের মূল বিষয়টি সংক্ষেপে লিখুন..."
            className={textareaClass}
          />
          <div className="mt-1.5 flex justify-between gap-3">
            {errors.excerpt ? (
              <p className="text-xs text-red-600">{errors.excerpt}</p>
            ) : (
              <span />
            )}
            <span className="text-xs tabular-nums text-gray-400">
              {form.excerpt.length}/500
            </span>
          </div>
        </div>
      </div>

      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <label className={labelClass}>সংবাদের মূল লেখা *</label>
          <select
            aria-label="Content language"
            value={form.language}
            onChange={(event) =>
              setField("language", event.target.value as ArticleLanguage)
            }
            className="h-9 rounded-lg border border-gray-200 bg-white px-3 text-xs font-medium text-gray-700 outline-none focus:border-[#176B45]"
          >
            <option value="bn">বাংলা</option>
            <option value="en">English</option>
          </select>
        </div>

        <ArticleContentEditor
          value={form.content}
          onChange={(value) => setField("content", value)}
          error={errors.content}
          language={form.language}
        />

        {errors.content && (
          <p className="mt-1.5 text-xs text-red-600">{errors.content}</p>
        )}
      </div>
    </SectionCard>
  );
}

export function ClassificationSection({
  form,
  setField,
}: {
  form: ArticleFormState;
  setField: FieldSetter;
}) {
  return (
    <SectionCard
      title="সংবাদের ধরন ও কৃতিত্ব"
      description="সংবাদের ধরন, প্রতিবেদক, সম্পাদক এবং সূত্রের তথ্য যোগ করুন।"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className={labelClass}>সংবাদের ধরন</label>
          <select
            value={form.newsType}
            onChange={(event) =>
              setField("newsType", event.target.value as NewsType)
            }
            className={inputClass}
          >
            {newsTypeOptions.map((type) => (
              <option key={type} value={type}>
                {prettyLabel(type)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass}>অগ্রাধিকার</label>
          <input
            type="number"
            min={0}
            max={100}
            value={form.priority}
            onChange={(event) =>
              setField("priority", Number(event.target.value) || 0)
            }
            className={inputClass}
          />
          <p className="mt-1.5 text-xs text-gray-400">
            বেশি নম্বর সম্পাদকীয় তালিকায় অগ্রাধিকার দিতে ব্যবহার করা যেতে পারে।
          </p>
        </div>

        <div>
          <label className={labelClass}>প্রতিবেদকের নাম</label>
          <input
            value={form.reporterName}
            onChange={(event) => setField("reporterName", event.target.value)}
            placeholder="প্রতিবেদক বা সংবাদদাতার নাম"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>সম্পাদকের নাম</label>
          <input
            value={form.editorName}
            onChange={(event) => setField("editorName", event.target.value)}
            placeholder="দায়িত্বপ্রাপ্ত সম্পাদকের নাম"
            className={inputClass}
          />
        </div>

        <div className="md:col-span-2">
          <label className={labelClass}>সংবাদের সূত্র</label>
          <input
            value={form.source}
            onChange={(event) => setField("source", event.target.value)}
            placeholder="নিজস্ব প্রতিবেদন, সংবাদ সংস্থা অথবা প্রেস বিজ্ঞপ্তি"
            className={inputClass}
          />
        </div>
      </div>
    </SectionCard>
  );
}

export function MediaDetailsSection({
  form,
  setField,
  errors,
}: {
  form: ArticleFormState;
  setField: FieldSetter;
  errors: Record<string, string>;
}) {
  return (
    <SectionCard
      title="মিডিয়া"
      description="ছবির ক্যাপশন, গ্যালারির ছবি এবং ভিডিওর লিংক যুক্ত করুন।"
    >
      <div className="grid gap-5">
        <div>
          <label className={labelClass}>ছবির ক্যাপশন</label>
          <input
            value={form.thumbnailCaption}
            onChange={(event) =>
              setField("thumbnailCaption", event.target.value)
            }
            placeholder="ছবির ক্যাপশন অথবা ছবির স্বত্ব/সূত্র লিখুন"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>গ্যালারির ছবির URL</label>
          <textarea
            value={form.galleryText}
            onChange={(event) => setField("galleryText", event.target.value)}
            rows={3}
            placeholder={
              "https://example.com/photo-1.jpg\nhttps://example.com/photo-2.jpg"
            }
            className={textareaClass}
          />
          <p className="mt-1.5 text-xs text-gray-400">
            প্রতি লাইনে একটি সম্পূর্ণ ছবির URL দিন। চাইলে কমা দিয়েও আলাদা করতে পারেন।
          </p>
          {errors.galleryText && (
            <p className="mt-1.5 text-xs text-red-600">
              {errors.galleryText}
            </p>
          )}
        </div>

        <div>
          <label className={labelClass}>ভিডিও URL</label>
          <input
            type="url"
            value={form.videoUrl}
            onChange={(event) => setField("videoUrl", event.target.value)}
            placeholder="https://youtube.com/watch?v=..."
            className={inputClass}
          />
        </div>
      </div>
    </SectionCard>
  );
}

export function TagsLocationSection({
  form,
  setField,
  addTag,
  removeTag,
  tagSuggestions,
  divisions,
  districts,
}: {
  form: ArticleFormState;
  setField: FieldSetter;
  addTag: (candidate?: string) => void;
  removeTag: (tag: string) => void;
  tagSuggestions: string[];
  divisions: DivisionOption[];
  districts: DistrictOption[];
}) {
  return (
    <SectionCard
      title="ট্যাগ ও অবস্থান"
      description="বিষয়ভিত্তিক ট্যাগ এবং সংবাদের স্থান নির্ধারণ করুন।"
    >
      <div>
        <label className={labelClass}>ট্যাগ</label>
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-gray-200 bg-white p-2.5 focus-within:border-[#176B45] focus-within:ring-4 focus-within:ring-[#176B45]/10">
          {form.tags.map((tag, index) => (
            <span
              key={`${tag}-${index}`}
              className="flex items-center gap-1.5 rounded-full bg-[#E9F3EC] px-3 py-1.5 text-xs font-semibold text-[#176B45]"
            >
              {tag}
              <button
                type="button"
                onClick={() => removeTag(tag)}
                aria-label={`Remove ${tag}`}
                className="rounded-full p-0.5 hover:bg-[#176B45]/10 hover:text-red-600"
              >
                <X size={12} />
              </button>
            </span>
          ))}

          <input
            value={form.tagInput}
            onChange={(event) => setField("tagInput", event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === ",") {
                event.preventDefault();
                addTag();
              }
            }}
            placeholder={
              form.tags.length
                ? "নতুন ট্যাগ যোগ করুন"
                : "ট্যাগ লিখে Enter চাপুন"
            }
            className="min-w-[180px] flex-1 bg-transparent px-1 py-1.5 text-sm outline-none placeholder:text-gray-400"
          />

          <button
            type="button"
            onClick={() => addTag()}
            aria-label="ট্যাগ যোগ করুন"
            className="flex size-8 items-center justify-center rounded-lg bg-[#176B45] text-white transition hover:bg-[#104B34]"
          >
            <Plus size={15} />
          </button>
        </div>

        {tagSuggestions.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            <span className="w-full text-xs font-medium text-gray-400">
              প্রস্তাবিত ট্যাগ
            </span>
            {tagSuggestions
              .filter((tag) => !form.tags.includes(tag))
              .slice(0, 10)
              .map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => addTag(tag)}
                  className="rounded-full border border-gray-200 px-3 py-1.5 text-xs text-gray-600 transition hover:border-[#176B45]/50 hover:bg-[#E9F3EC] hover:text-[#176B45]"
                >
                  + {tag}
                </button>
              ))}
          </div>
        )}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label className={labelClass}>বিভাগ</label>
          <select
            value={form.division}
            onChange={(event) => {
              setField("division", event.target.value);
              setField("district", "");
            }}
            className={inputClass}
          >
            <option value="">বিভাগ নির্বাচন করুন</option>
            {divisions.map((division) => (
              <option key={division.id} value={division.name}>
                {division.nameBn} ({division.name})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass}>জেলা</label>
          <select
            value={form.district}
            onChange={(event) => setField("district", event.target.value)}
            disabled={!form.division}
            className={inputClass}
          >
            <option value="">জেলা নির্বাচন করুন</option>
            {districts.map((district) => (
              <option key={district.id} value={district.name}>
                {district.nameBn} ({district.name})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className={labelClass}>উপজেলা / থানা</label>
          <input
            value={form.upazila}
            onChange={(event) => setField("upazila", event.target.value)}
            placeholder="উপজেলা বা থানার নাম (ঐচ্ছিক)"
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>ঠিকানা / এলাকা</label>
          <input
            value={form.address}
            onChange={(event) => setField("address", event.target.value)}
            placeholder="স্থানীয় ঠিকানা (ঐচ্ছিক)"
            className={inputClass}
          />
        </div>
      </div>
    </SectionCard>
  );
}

export function RelatedArticlesSection({
  article,
  articles,
  loading,
  selectedIds,
  onToggle,
}: {
  article?: { articleId: string };
  articles: RelatedArticleOption[];
  loading: boolean;
  selectedIds: string[];
  onToggle: (articleId: string) => void;
}) {
  return (
    <SectionCard
      title="সম্পর্কিত সংবাদ"
      description="এই সংবাদের সঙ্গে দেখানোর জন্য সর্বোচ্চ ২০টি সংবাদ নির্বাচন করুন।"
    >
      <div className="max-h-72 space-y-1 overflow-y-auto rounded-xl border border-gray-200 p-2">
        {loading && (
          <p className="p-3 text-sm text-gray-500">সংবাদ লোড হচ্ছে...</p>
        )}

        {!loading && articles.length === 0 && (
          <p className="p-3 text-sm text-gray-500">
            এখনো কোনো সংবাদ পাওয়া যায়নি।
          </p>
        )}

        {articles
          .filter((item) => item.articleId !== article?.articleId)
          .map((item) => {
            const selected = selectedIds.includes(item.articleId);

            return (
              <label
                key={item.articleId}
                className="flex cursor-pointer items-start gap-3 rounded-lg p-3 transition hover:bg-[#F5F8F5]"
              >
                <input
                  type="checkbox"
                  checked={selected}
                  onChange={() => onToggle(item.articleId)}
                  className="mt-1 size-4 accent-[#176B45]"
                />
                <span className="min-w-0">
                  <span className="block text-sm font-medium leading-5 text-gray-800">
                    {item.title}
                  </span>
                  <span className="mt-1 block text-xs text-gray-400">
                    {item.category?.name || "বিভাগহীন"} ·{" "}
                    {prettyLabel(item.status)}
                  </span>
                </span>
              </label>
            );
          })}
      </div>
    </SectionCard>
  );
}

export function SocialLinksSection({
  value,
  onChange,
  errors,
}: {
  value: ArticleFormState["socialLinks"];
  onChange: (
    field: keyof ArticleFormState["socialLinks"],
    value: string,
  ) => void;
  errors: Record<string, string | undefined>;
}) {
  return (
    <SectionCard
      title="সোশ্যাল মিডিয়া লিংক"
      description="সংবাদের সঙ্গে সম্পর্কিত সামাজিক যোগাযোগমাধ্যমের লিংক যোগ করুন।"
    >
      <ArticleSocialLinksSection
        value={value}
        onChange={onChange}
        errors={errors}
      />
    </SectionCard>
  );
}