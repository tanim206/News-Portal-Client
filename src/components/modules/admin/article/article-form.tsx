"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ImagePlus, Loader2, Plus, X } from "lucide-react";

import locations from "@/data/bangladesh-locations.json";

import { useGetAllCategories } from "@/hooks/category.hook";
import {
  useCreateArticle,
  useGetAllArticlesForAdmin,
  useUpdateArticle,
} from "@/hooks/article.hook";

import type {
  ArticleLanguage,
  ArticleStatus,
  IArticle,
  ICreateArticlePayload,
  IUpdateArticlePayload,
  NewsType,
} from "@/types";

import ArticleContentEditor from "./article-content-editor";
import ArticleSocialLinksSection, {
  type ISocialLinksState,
} from "./article-social-links-section";

interface ArticleFormProps {
  article?: IArticle;
  mode: "create" | "edit";
}

interface FormState {
  categoryId: string;
  title: string;
  subtitle: string;
  excerpt: string;
  content: string;

  language: ArticleLanguage;
  newsType: NewsType;
  priority: number;

  thumbnailCaption: string;
  galleryText: string;
  videoUrl: string;

  source: string;
  reporterName: string;
  editorName: string;

  tags: string[];
  tagInput: string;

  division: string;
  district: string;
  upazila: string;
  address: string;

  isBreaking: boolean;
  isFeatured: boolean;
  status: ArticleStatus;

  relatedArticleIds: string[];
  secondaryCategoryIds: string[];
  socialLinks: ISocialLinksState;
}

const emptySocialLinks: ISocialLinksState = {
  facebook: "",
  youtube: "",
  twitter: "",
  instagram: "",
};

const createInitialState = (): FormState => ({
  categoryId: "",
  title: "",
  subtitle: "",
  excerpt: "",
  content: "",

  language: "bn",
  newsType: "REGULAR",
  priority: 0,

  thumbnailCaption: "",
  galleryText: "",
  videoUrl: "",

  source: "",
  reporterName: "",
  editorName: "",

  tags: [],
  tagInput: "",

  division: "",
  district: "",
  upazila: "",
  address: "",

  isBreaking: false,
  isFeatured: false,
  status: "DRAFT",

  relatedArticleIds: [],
  secondaryCategoryIds: [],
  socialLinks: { ...emptySocialLinks },
});

const initialState = createInitialState();

const newsTypeOptions: NewsType[] = [
  "REGULAR",
  "BREAKING",
  "FEATURE",
  "ANALYSIS",
  "INTERVIEW",
  "REPORT",
  "PHOTO",
  "VIDEO",
];

const statusOptions: ArticleStatus[] = [
  "DRAFT",
  "PENDING",
  "PUBLISHED",
  "ARCHIVED",
];

const prettyLabel = (value: string) =>
  value
    .split("_")
    .map((part) => part.charAt(0) + part.slice(1).toLowerCase())
    .join(" ");

const stripHtml = (html: string) =>
  html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export default function ArticleForm({ article, mode }: ArticleFormProps) {
  const [form, setForm] = useState<FormState>(initialState);
  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const { data: categoryData, isLoading: categoriesLoading } =
    useGetAllCategories({ page: 1, limit: 100 });

  const {
    data: adminArticleData,
    isLoading: relatedArticlesLoading,
  } = useGetAllArticlesForAdmin({ page: 1, limit: 100 });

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

      secondaryCategoryIds:
        article.secondaryCategoryIds ?? [],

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
  );

  const availableArticles = adminArticleData?.articles ?? [];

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

  const setField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => ({ ...previous, [key]: "" }));
  };

  const handleSocialLinkChange = (
    field: keyof ISocialLinksState,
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
        thumbnail: "Please select an image file.",
      }));
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrors((previous) => ({
        ...previous,
        thumbnail: "Image size must be less than 5MB.",
      }));
      return;
    }

    setThumbnail(file);
    setPreview((previous) => {
      if (previous?.startsWith("blob:")) URL.revokeObjectURL(previous);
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
      nextErrors.title = "Title must be at least 5 characters.";
    }

    if (form.excerpt.trim().length < 10) {
      nextErrors.excerpt = "Excerpt must be at least 10 characters.";
    }

    if (!stripHtml(form.content)) {
      nextErrors.content = "Article content is required.";
    }

    if (!form.categoryId) {
      nextErrors.categoryId = "Please select a category.";
    }

    if (mode === "create" && !thumbnail) {
      nextErrors.thumbnail = "Article thumbnail is required.";
    }

    const gallery = form.galleryText
      .split(/[\n,]+/)
      .map((url) => url.trim())
      .filter(Boolean);

    if (gallery.some((url) => !/^https?:\/\//i.test(url))) {
      nextErrors.galleryText = "Gallery items must be full http(s) URLs.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validate()) return;

    const tags = [...form.tags];
    const pendingTag = form.tagInput.trim();
    if (pendingTag && !tags.includes(pendingTag)) tags.push(pendingTag);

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

  const inputClass =
    "h-11 w-full rounded-lg border border-gray-200 bg-white px-3 text-sm outline-none transition focus:border-[#176B45] focus:ring-2 focus:ring-[#176B45]/10 disabled:cursor-not-allowed disabled:opacity-60";

  const textareaClass =
    "w-full rounded-lg border border-gray-200 bg-white p-3 text-sm outline-none transition focus:border-[#176B45] focus:ring-2 focus:ring-[#176B45]/10";

  const labelClass = "mb-2 block text-sm font-medium text-gray-700";

  const renderError = (field: string) =>
    errors[field] ? (
      <p className="mt-1 text-xs text-red-600">{errors[field]}</p>
    ) : null;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="min-w-0 space-y-6">
          {/* EDITORIAL CONTENT */}
          <section className="space-y-5 rounded-xl border bg-white p-5">
            <div>
              <h2 className="font-semibold text-gray-900">Editorial Content</h2>
              <p className="mt-1 text-sm text-gray-500">
                Headline, summary and full story body.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className={labelClass}>Article Title *</label>
                <input
                  value={form.title}
                  onChange={(event) => setField("title", event.target.value)}
                  placeholder="Enter article headline"
                  className={inputClass}
                />
                {renderError("title")}
              </div>

              <div className="md:col-span-2">
                <label className={labelClass}>Subtitle</label>
                <input
                  value={form.subtitle}
                  onChange={(event) => setField("subtitle", event.target.value)}
                  placeholder="Optional secondary headline"
                  className={inputClass}
                />
              </div>

              <div className="md:col-span-2">
                <label className={labelClass}>Excerpt *</label>
                <textarea
                  value={form.excerpt}
                  onChange={(event) => setField("excerpt", event.target.value)}
                  rows={3}
                  maxLength={500}
                  placeholder="Write a short summary of the article..."
                  className={textareaClass}
                />
                <div className="mt-1 flex justify-between">
                  {errors.excerpt ? (
                    <p className="text-xs text-red-600">{errors.excerpt}</p>
                  ) : (
                    <span />
                  )}
                  <span className="text-xs text-gray-400">
                    {form.excerpt.length}/500
                  </span>
                </div>
              </div>
            </div>

            <div>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
                <label className={labelClass}>Article Content *</label>

                <div className="flex items-center gap-2">
                  <select
                    aria-label="Content language"
                    value={form.language}
                    onChange={(event) =>
                      setField("language", event.target.value as ArticleLanguage)
                    }
                    className="h-9 rounded-lg border border-gray-200 bg-white px-2 text-xs"
                  >
                    <option value="bn">বাংলা</option>
                    <option value="en">English</option>
                  </select>
                </div>
              </div>

              <ArticleContentEditor
                value={form.content}
                onChange={(value) => setField("content", value)}
                error={errors.content}
                language={form.language}
              />

              {renderError("content")}
            </div>
          </section>

          {/* CLASSIFICATION & PEOPLE */}
          <section className="space-y-5 rounded-xl border bg-white p-5">
            <div>
              <h2 className="font-semibold text-gray-900">
                Classification &amp; Credits
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                News type, reporters, sources and editorial priority.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className={labelClass}>News Type</label>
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
                <label className={labelClass}>Priority</label>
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
                <p className="mt-1 text-xs text-gray-400">
                  Higher numbers can be used by editorial queues.
                </p>
              </div>

              <div>
                <label className={labelClass}>Reporter Name</label>
                <input
                  value={form.reporterName}
                  onChange={(event) =>
                    setField("reporterName", event.target.value)
                  }
                  placeholder="Reporter / correspondent"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Editor Name</label>
                <input
                  value={form.editorName}
                  onChange={(event) => setField("editorName", event.target.value)}
                  placeholder="Responsible editor"
                  className={inputClass}
                />
              </div>

              <div className="md:col-span-2">
                <label className={labelClass}>News Source</label>
                <input
                  value={form.source}
                  onChange={(event) => setField("source", event.target.value)}
                  placeholder="Own reporting, agency or press release"
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* MEDIA */}
          <section className="space-y-5 rounded-xl border bg-white p-5">
            <div>
              <h2 className="font-semibold text-gray-900">Media</h2>
              <p className="mt-1 text-sm text-gray-500">
                Featured photo, gallery links and video embed.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className={labelClass}>Thumbnail Caption</label>
                <input
                  value={form.thumbnailCaption}
                  onChange={(event) =>
                    setField("thumbnailCaption", event.target.value)
                  }
                  placeholder="Caption or credit for the featured image"
                  className={inputClass}
                />
              </div>

              <div className="md:col-span-2">
                <label className={labelClass}>Gallery URLs</label>
                <textarea
                  value={form.galleryText}
                  onChange={(event) =>
                    setField("galleryText", event.target.value)
                  }
                  rows={3}
                  placeholder={"https://example.com/photo-1.jpg\nhttps://example.com/photo-2.jpg"}
                  className={textareaClass}
                />
                <p className="mt-1 text-xs text-gray-400">
                  One full image URL per line, or separate with commas.
                </p>
                {renderError("galleryText")}
              </div>

              <div className="md:col-span-2">
                <label className={labelClass}>Video URL</label>
                <input
                  type="url"
                  value={form.videoUrl}
                  onChange={(event) => setField("videoUrl", event.target.value)}
                  placeholder="https://youtube.com/watch?v=..."
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* TAGS & LOCATION */}
          <section className="space-y-5 rounded-xl border bg-white p-5">
            <div>
              <h2 className="font-semibold text-gray-900">Tags &amp; Location</h2>
              <p className="mt-1 text-sm text-gray-500">
                Help readers find this story by topic and place.
              </p>
            </div>

            <div>
              <label className={labelClass}>Tags</label>

              <div className="flex flex-wrap items-center gap-2 rounded-lg border border-gray-200 bg-white p-2">
                {form.tags.map((tag, index) => (
                  <span
                    key={`${tag}-${index}`}
                    className="flex items-center gap-1 rounded-full bg-[#E9F3EC] px-2.5 py-1 text-xs font-medium text-[#176B45]"
                  >
                    {tag}
                    <button
                      type="button"
                      onClick={() => removeTag(tag)}
                      aria-label={`Remove ${tag}`}
                      className="hover:text-red-600"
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
                  placeholder={form.tags.length ? "Add tag" : "Type a tag and press Enter"}
                  className="min-w-[180px] flex-1 bg-transparent px-1 py-1 text-sm outline-none"
                />

                <button
                  type="button"
                  onClick={() => addTag()}
                  aria-label="Add tag"
                  className="flex size-7 items-center justify-center rounded bg-[#176B45] text-white hover:bg-[#104B34]"
                >
                  <Plus size={14} />
                </button>
              </div>

              {tagSuggestions.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {tagSuggestions
                    .filter((tag) => !form.tags.includes(tag))
                    .slice(0, 10)
                    .map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => addTag(tag)}
                        className="rounded-full border border-gray-200 px-2 py-1 text-xs text-gray-600 hover:border-[#176B45] hover:text-[#176B45]"
                      >
                        + {tag}
                      </button>
                    ))}
                </div>
              )}
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className={labelClass}>Division</label>
                <select
                  value={form.division}
                  onChange={(event) => {
                    setForm((previous) => ({
                      ...previous,
                      division: event.target.value,
                      district: "",
                    }));
                  }}
                  className={inputClass}
                >
                  <option value="">Select division</option>
                  {locations.divisions.map((division) => (
                    <option key={division.id} value={division.name}>
                      {division.nameBn} ({division.name})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>District</label>
                <select
                  value={form.district}
                  onChange={(event) => setField("district", event.target.value)}
                  disabled={!form.division}
                  className={inputClass}
                >
                  <option value="">Select district</option>
                  {districts.map((district) => (
                    <option key={district.id} value={district.name}>
                      {district.nameBn} ({district.name})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Upazila / Thana</label>
                <input
                  value={form.upazila}
                  onChange={(event) => setField("upazila", event.target.value)}
                  placeholder="Optional"
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Address / Locality</label>
                <input
                  value={form.address}
                  onChange={(event) => setField("address", event.target.value)}
                  placeholder="Optional local address"
                  className={inputClass}
                />
              </div>
            </div>
          </section>

          {/* RELATED ARTICLES */}
          <section className="space-y-4 rounded-xl border bg-white p-5">
            <div>
              <h2 className="font-semibold text-gray-900">Related Articles</h2>
              <p className="mt-1 text-sm text-gray-500">
                Pick up to 20 stories to show alongside this article.
              </p>
            </div>

            <div className="max-h-64 space-y-1 overflow-y-auto rounded-lg border border-gray-200 p-2">
              {relatedArticlesLoading && (
                <p className="p-3 text-sm text-gray-500">
                  Loading articles...
                </p>
              )}

              {!relatedArticlesLoading && availableArticles.length === 0 && (
                <p className="p-3 text-sm text-gray-500">
                  No articles available yet.
                </p>
              )}

              {availableArticles
                .filter((item) => item.articleId !== article?.articleId)
                .map((item) => {
                  const selected = form.relatedArticleIds.includes(
                    item.articleId,
                  );

                  return (
                    <label
                      key={item.articleId}
                      className="flex cursor-pointer items-start gap-3 rounded-md p-2 hover:bg-gray-50"
                    >
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => toggleRelatedArticle(item.articleId)}
                        className="mt-1 size-4 accent-[#176B45]"
                      />

                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium text-gray-800">
                          {item.title}
                        </span>
                        <span className="block text-xs text-gray-400">
                          {item.category?.name || "Uncategorized"} · {item.status}
                        </span>
                      </span>
                    </label>
                  );
                })}
            </div>
          </section>

          <ArticleSocialLinksSection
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

        {/* SIDEBAR */}
        <aside className="space-y-6">
          <section className="space-y-4 rounded-xl border bg-white p-5">
            <div>
              <h2 className="font-semibold text-gray-900">Featured Image *</h2>
              <p className="mt-1 text-xs text-gray-500">
                Recommended: 1200 × 675px, maximum 5MB.
              </p>
            </div>

            <label className="group relative flex min-h-44 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-lg border-2 border-dashed border-gray-200 bg-gray-50 text-center hover:border-[#176B45]">
              {preview ? (
                <>
                  <img
                    src={preview}
                    alt="Article thumbnail preview"
                    className="absolute inset-0 h-full w-full object-cover"
                  />

                  <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-sm font-medium text-white opacity-0 transition group-hover:opacity-100">
                    Change thumbnail
                  </span>
                </>
              ) : (
                <>
                  <ImagePlus className="mb-2 h-8 w-8 text-gray-400" />
                  <span className="text-sm font-medium text-gray-700">
                    Upload thumbnail
                  </span>
                  <span className="mt-1 text-xs text-gray-400">
                    PNG, JPG or WEBP
                  </span>
                </>
              )}

              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={(event) => handleThumbnail(event.target.files?.[0])}
              />
            </label>

            {thumbnail && (
              <button
                type="button"
                onClick={() => {
                  if (preview?.startsWith("blob:")) {
                    URL.revokeObjectURL(preview);
                  }
                  setThumbnail(null);
                  setPreview(article?.thumbnail || null);
                }}
                className="flex items-center gap-1 text-xs text-red-600 hover:underline"
              >
                <X className="h-3 w-3" />
                Remove new selection
              </button>
            )}

            {renderError("thumbnail")}
          </section>

          <section className="space-y-4 rounded-xl border bg-white p-5">
            <h2 className="font-semibold text-gray-900">Publishing Settings</h2>

            <div>
              <label className={labelClass}>Category *</label>
              <select
                value={form.categoryId}
                onChange={(event) => setField("categoryId", event.target.value)}
                disabled={isBusy}
                className={inputClass}
              >
                <option value="">
                  {categoriesLoading ? "Loading categories..." : "Select category"}
                </option>

                {categories.map((category) => (
                  <option
                    key={category.categoryId}
                    value={category.categoryId}
                  >
                    {category.name}
                  </option>
                ))}
              </select>

              {renderError("categoryId")}
              </div>

              {/* Secondary Categories */}
              <div>
                <label className={labelClass}>Secondary Categories</label>
                <div className="mt-2 space-y-1 max-h-48 overflow-y-auto rounded-lg border border-gray-200 p-2">
                  {form.secondaryCategoryIds.length > 0 ? (
                    <p className="text-xs text-gray-500">
                      {form.secondaryCategoryIds.length} selected{
                        form.secondaryCategoryIds.length !== 1 ? "s" : ""
                      }
                    </p>
                  ) : (
                    <p className="text-xs text-gray-500 select-none">
                      No secondary categories selected
                    </p>
                  )}

                  <div className="flex flex-wrap gap-1">
                    {categories.map((category) => {
                      const isSelected = form.secondaryCategoryIds.includes(
                        category.categoryId,
                      );
                      return (
                        <label
                          key={category.categoryId}
                          className="flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs transition-colors focus:outline-none focus:ring-2 focus:ring-[#176B45]/20"
                          style={{
                            background:
                              isSelected ? "#E9F3EC" : "transparent",
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() =>
                              setForm((previous) => ({
                                ...previous,
                                secondaryCategoryIds:
                                  isSelected
                                    ? previous.secondaryCategoryIds.filter(
                                        (id) => id !== category.categoryId,
                                      )
                                    : [...previous.secondaryCategoryIds, category.categoryId],
                              }))
                            }
                            className="size-4 accent-[#176B45] cursor-pointer"
                          />
                          {category.name}
                        </label>
                      );
                    })}
                  </div>

                  <div className="mt-2 text-sm text-gray-400">
                    <p className="text-gray-500">
                      Maximum 20 secondary categories. Cannot include the primary category.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <label className={labelClass}>Article Status</label>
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

            <div className="space-y-3 border-t pt-4">
              <label className="flex cursor-pointer items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-gray-800">
                    Breaking News
                  </p>
                  <p className="text-xs text-gray-500">
                    Show in the breaking news ticker.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={form.isBreaking}
                  onChange={(event) =>
                    setField("isBreaking", event.target.checked)
                  }
                  className="h-4 w-4 accent-[#176B45]"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-gray-800">
                    Featured Article
                  </p>
                  <p className="text-xs text-gray-500">
                    Highlight on the homepage.
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(event) =>
                    setField("isFeatured", event.target.checked)
                  }
                  className="h-4 w-4 accent-[#176B45]"
                />
              </label>
            </div>
          </section>

          <button
            type="submit"
            disabled={isBusy}
            className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#176B45] px-5 text-sm font-semibold text-white transition hover:bg-[#104B34] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending && <Loader2 className="h-4 w-4 animate-spin" />}
            {categoriesLoading && !isPending && (
              <Loader2 className="h-4 w-4 animate-spin" />
            )}

            {mode === "create" ? "Create Article" : "Save Changes"}
          </button>
        </aside>
      </div>
    </form>
  );
}
