"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { FilePlus2 } from "lucide-react";

import locations from "@/data/bangladesh-locations.json";

import { useGetAllCategories } from "@/hooks/category.hook";
import {
  useCreateArticle,
  useGetAllArticlesForAdmin,
  useUpdateArticle,
} from "@/hooks/article.hook";

import type {
  IArticle,
  ICreateArticlePayload,
  IUpdateArticlePayload,
} from "@/types";

import { createInitialState, stripHtml } from "./form/article-form.constants";

import type {
  ArticleFormProps,
  ArticleFormState,
  CategoryOption,
  RelatedArticleOption,
} from "./form/article-form.types";

import {
  ClassificationSection,
  EditorialSection,
  MediaDetailsSection,
  RelatedArticlesSection,
  SocialLinksSection,
  TagsLocationSection,
} from "./form/article-form-sections";

import {
  PublishingSettingsSection,
  SubmitArticleButton,
  ThumbnailSection,
} from "./form/article-form-sidebar";

export default function ArticleForm({ article, mode }: ArticleFormProps) {
  const [form, setForm] = useState<ArticleFormState>(createInitialState);
  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { data: categoryData, isLoading: categoriesLoading } =
    useGetAllCategories({ page: 1, limit: 100 });

  const { data: adminArticleData, isLoading: relatedArticlesLoading } =
    useGetAllArticlesForAdmin({ page: 1, limit: 100 });

  const createMutation = useCreateArticle();
  const updateMutation = useUpdateArticle();

  const isPending = createMutation.isPending || updateMutation.isPending;
  const isBusy = isPending || categoriesLoading;

  useEffect(() => {
    if (!article) return;

    setForm({
      categoryId: article.categoryId,
      title: article.title,
      subtitle: article.subtitle || "",
      excerpt: article.excerpt,
      content: article.content,

      language: article.language || "bn",
      newsType: article.newsType || "REGULAR",
      priority: article.priority ?? 0,

      thumbnailCaption: article.thumbnailCaption || "",
      galleryText: article.gallery?.join("\n") || "",
      videoUrl: article.videoUrl || "",

      source: article.source || "",
      reporterName: article.reporterName || "",
      editorName: article.editorName || "",

      tags: Array.from(new Set(article.tags ?? [])),
      tagInput: "",

      division: article.division || "",
      district: article.district || "",
      upazila: article.upazila || "",
      address: article.address || "",

      isBreaking: article.isBreaking,
      isFeatured: article.isFeatured,
      status: article.status,

      relatedArticleIds:
        article.relatedArticles?.map((item) => item.articleId) || [],

      secondaryCategoryIds: article.secondaryCategoryIds ?? [],

      socialLinks: {
        facebook: article.socialLinks?.facebook || "",
        youtube: article.socialLinks?.youtube || "",
        twitter: article.socialLinks?.twitter || "",
        instagram: article.socialLinks?.instagram || "",
      },
    });

    setPreview(article.thumbnail);
  }, [article]);

  const categories = (categoryData?.categories ?? []).filter(
    (category) => category.isActive,
  ) as CategoryOption[];

  const availableArticles = (adminArticleData?.articles ??
    []) as RelatedArticleOption[];

  const tagSuggestions = useMemo(() => {
    const tags = new Set<string>();

    availableArticles.forEach((item) => {
      item.tags?.forEach((tag) => {
        if (tag.trim()) tags.add(tag.trim());
      });
    });

    return [...tags].slice(0, 24);
  }, [availableArticles]);

  const districts = useMemo(() => {
    const selected = locations.divisions.find(
      (division) => division.name === form.division,
    );

    return selected?.districts ?? [];
  }, [form.division]);

  const setField = <K extends keyof ArticleFormState>(
    key: K,
    value: ArticleFormState[K],
  ) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: "" }));
  };

  const handleSocialLinkChange = (
    field: keyof ArticleFormState["socialLinks"],
    value: string,
  ) => {
    setForm((previous) => ({
      ...previous,
      socialLinks: { ...previous.socialLinks, [field]: value },
    }));

    setErrors((previous) => ({
      ...previous,
      [`socialLinks.${field}`]: "",
    }));
  };

  const handleThumbnail = (file?: File) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setErrors((previous) => ({
        ...previous,
        thumbnail: "অনুগ্রহ করে একটি ছবির ফাইল নির্বাচন করুন।",
      }));
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrors((previous) => ({
        ...previous,
        thumbnail: "ছবির সাইজ ৫MB-এর কম হতে হবে।",
      }));
      return;
    }

    setThumbnail(file);

    setPreview((previous) => {
      if (previous?.startsWith("blob:")) {
        URL.revokeObjectURL(previous);
      }

      return URL.createObjectURL(file);
    });

    setErrors((previous) => ({ ...previous, thumbnail: "" }));
  };

  const addTag = (candidate?: string) => {
    const value = (candidate ?? form.tagInput).trim();
    if (!value) return;

    setForm((previous) => ({
      ...previous,
      tags: previous.tags.includes(value)
        ? previous.tags
        : [...previous.tags, value].slice(0, 20),
      tagInput: candidate ? previous.tagInput : "",
    }));
  };

  const removeTag = (tag: string) => {
    setForm((previous) => ({
      ...previous,
      tags: previous.tags.filter((item) => item !== tag),
    }));
  };

  const toggleRelatedArticle = (articleId: string) => {
    setForm((previous) => ({
      ...previous,
      relatedArticleIds: previous.relatedArticleIds.includes(articleId)
        ? previous.relatedArticleIds.filter((id) => id !== articleId)
        : [...previous.relatedArticleIds, articleId].slice(0, 20),
    }));
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};

    if (form.title.trim().length < 5) {
      nextErrors.title = "শিরোনামে কমপক্ষে ৫টি অক্ষর থাকতে হবে।";
    }

    if (form.excerpt.trim().length < 10) {
      nextErrors.excerpt = "সংক্ষিপ্ত বিবরণে কমপক্ষে ১০টি অক্ষর থাকতে হবে।";
    }

    if (!stripHtml(form.content)) {
      nextErrors.content = "সংবাদের মূল লেখা আবশ্যক।";
    }

    if (!form.categoryId) {
      nextErrors.categoryId = "অনুগ্রহ করে একটি বিভাগ নির্বাচন করুন।";
    }

    if (mode === "create" && !thumbnail) {
      nextErrors.thumbnail = "সংবাদের প্রধান ছবি আবশ্যক।";
    }

    const gallery = form.galleryText
      .split(/[\n,]+/)
      .map((url) => url.trim())
      .filter(Boolean);

    if (gallery.some((url) => !/^https?:\/\//i.test(url))) {
      nextErrors.galleryText =
        "গ্যালারির প্রতিটি আইটেম পূর্ণ http(s) URL হতে হবে।";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validate()) return;

    const tags = [...form.tags];
    const pendingTag = form.tagInput.trim();

    if (pendingTag && !tags.includes(pendingTag)) {
      tags.push(pendingTag);
    }

    const gallery = form.galleryText
      .split(/[\n,]+/)
      .map((url) => url.trim())
      .filter(Boolean);

    const cleanedSocialLinks = {
      facebook: form.socialLinks.facebook.trim() || undefined,
      youtube: form.socialLinks.youtube.trim() || undefined,
      twitter: form.socialLinks.twitter.trim() || undefined,
      instagram: form.socialLinks.instagram.trim() || undefined,
    };

    const hasSocialLinks = Object.values(cleanedSocialLinks).some(Boolean);

    const sharedFields = {
      title: form.title.trim(),
      subtitle: form.subtitle.trim() || undefined,
      excerpt: form.excerpt.trim(),
      content: form.content,
      language: form.language,
      newsType: form.newsType,
      priority: form.priority,
      thumbnailCaption: form.thumbnailCaption.trim() || undefined,
      gallery,
      videoUrl: form.videoUrl.trim() || undefined,
      source: form.source.trim() || undefined,
      reporterName: form.reporterName.trim() || undefined,
      editorName: form.editorName.trim() || undefined,
      tags,
      division: form.division || undefined,
      district: form.district || undefined,
      upazila: form.upazila.trim() || undefined,
      address: form.address.trim() || undefined,
      isBreaking: form.isBreaking,
      isFeatured: form.isFeatured,
      status: form.status,
      relatedArticleIds: form.relatedArticleIds,
      secondaryCategoryIds: form.secondaryCategoryIds,
      socialLinks: hasSocialLinks ? cleanedSocialLinks : undefined,
      categoryId: form.categoryId,
    };

    if (mode === "create") {
      if (!thumbnail) return;

      const payload: ICreateArticlePayload = {
        ...sharedFields,
        thumbnail,
      };

      createMutation.mutate(payload);
      return;
    }

    if (!article) return;

    const payload: IUpdateArticlePayload = {
      ...sharedFields,
      subtitle: form.subtitle.trim() || null,
      thumbnailCaption: form.thumbnailCaption.trim() || null,
      videoUrl: form.videoUrl.trim() || null,
      source: form.source.trim() || null,
      reporterName: form.reporterName.trim() || null,
      editorName: form.editorName.trim() || null,
      division: form.division || null,
      district: form.district || null,
      upazila: form.upazila.trim() || null,
      address: form.address.trim() || null,
      socialLinks: hasSocialLinks ? cleanedSocialLinks : null,
      thumbnail: thumbnail ?? undefined,
    };

    updateMutation.mutate({ articleId: article.articleId, payload });
  };

  const handleRemoveThumbnail = () => {
    if (preview?.startsWith("blob:")) {
      URL.revokeObjectURL(preview);
    }

    setThumbnail(null);
    setPreview(article?.thumbnail || null);
  };

  const divisions = locations.divisions;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="sticky top-2 z-30 flex flex-col gap-3 rounded-2xl border border-[#176B45]/15 bg-white/95 p-3 shadow-lg shadow-[#104B34]/5 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex min-w-0 items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#E9F3EC] text-[#176B45]">
            <FilePlus2 className="size-5" />
          </span>

          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-[#104B34]">
              {mode === "create"
                ? "নতুন সংবাদ প্রস্তুত করুন"
                : "সংবাদ সম্পাদনা করুন"}
            </p>

            <p className="mt-0.5 text-xs text-gray-500">
              প্রয়োজনীয় তথ্য পূরণ করে সংরক্ষণ করুন
            </p>
          </div>
        </div>

        <div className="sm:w-auto sm:min-w-48">
          <SubmitArticleButton
            mode={mode}
            isBusy={isBusy}
            isPending={isPending}
            categoriesLoading={categoriesLoading}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-6">
          <EditorialSection form={form} setField={setField} errors={errors} />

          <ClassificationSection form={form} setField={setField} />

          <MediaDetailsSection
            form={form}
            setField={setField}
            errors={errors}
          />

          <TagsLocationSection
            form={form}
            setField={setField}
            addTag={addTag}
            removeTag={removeTag}
            tagSuggestions={tagSuggestions}
            divisions={divisions}
            districts={districts}
          />

          <RelatedArticlesSection
            article={article}
            articles={availableArticles}
            loading={relatedArticlesLoading}
            selectedIds={form.relatedArticleIds}
            onToggle={toggleRelatedArticle}
          />

          <SocialLinksSection
            value={form.socialLinks}
            onChange={handleSocialLinkChange}
            errors={{
              facebook: errors["socialLinks.facebook"],
              youtube: errors["socialLinks.youtube"],
              twitter: errors["socialLinks.twitter"],
              instagram: errors["socialLinks.instagram"],
            }}
          />
        </div>

        <aside className="min-w-0 space-y-6">
          <ThumbnailSection
            preview={preview}
            article={article}
            thumbnail={thumbnail}
            onSelect={handleThumbnail}
            onRemove={handleRemoveThumbnail}
            error={errors.thumbnail}
          />

          <PublishingSettingsSection
            form={form}
            setField={setField}
            categories={categories}
            categoriesLoading={categoriesLoading}
            isBusy={isBusy}
          />
        </aside>
      </div>
    </form>
  );
}
