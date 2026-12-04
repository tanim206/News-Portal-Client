"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Edit3,
  Eye,
  FileText,
  Flame,
  Globe,
  Image as ImageIcon,
  Layers,
  Loader2,
  MapPin,
  Share2,
  Star,
  Tag,
  User,
  Video,
} from "lucide-react";

import { useGetAdminArticle } from "@/hooks/article.hook";

import type { IArticle } from "@/types";

interface ArticleDetailsPageProps {
  params?: Promise<{
    articleId: string;
  }>;
}

function toBanglaNumber(value: number | string | undefined | null): string {
  const num = Number(value ?? 0);
  if (Number.isNaN(num)) return "০";
  return new Intl.NumberFormat("bn-BD", {
    useGrouping: false,
  }).format(num);
}

function formatBanglaDateTime(dateValue?: string | Date | null): string {
  if (!dateValue) return "—";
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("bn-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

const getStatusBadgeStyle = (status: string) => {
  if (status === "PUBLISHED") {
    return {
      label: "প্রকাশিত",
      className: "border-emerald-200 bg-emerald-50 text-emerald-800",
    };
  }
  if (status === "PENDING") {
    return {
      label: "অপেক্ষমাণ",
      className: "border-amber-200 bg-amber-50 text-amber-800",
    };
  }
  if (status === "DRAFT") {
    return {
      label: "খসড়া",
      className: "border-sky-200 bg-sky-50 text-sky-800",
    };
  }
  return {
    label: "আর্কাইভড",
    className: "border-rose-200 bg-rose-50 text-rose-800",
  };
};

export default function ArticleDetailsPage(_props: ArticleDetailsPageProps) {
  const { articleId } = useParams() as { articleId: string };

  const { data: article, isLoading, isError } = useGetAdminArticle(articleId);

  if (isLoading) {
    return (
      <div className="flex min-h-72 flex-col items-center justify-center gap-3 p-6">
        <Loader2 className="h-8 w-8 animate-spin text-[#176B45]" />
        <p className="text-sm font-medium text-[#68766d]">
          সংবাদের বিস্তারিত তথ্য লোড হচ্ছে...
        </p>
      </div>
    );
  }

  if (isError || !article) {
    return (
      <div className="p-4 md:p-6">
        <div className="mx-auto max-w-xl rounded-xl border border-[#dfe7e0] bg-white p-8 text-center shadow-2xs">
          <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-rose-50 text-rose-600">
            <FileText className="size-6" />
          </div>
          <h2 className="text-xl font-bold text-[#172D24]">
            সংবাদটি পাওয়া যায়নি
          </h2>
          <p className="mt-2 text-sm text-[#68766d]">
            কাঙ্ক্ষিত সংবাদটি লোড করা সম্ভব হয়নি। এটি হয়তো মুছে ফেলা হয়েছে বা
            আর্কাইভ করা হয়েছে।
          </p>
          <div className="mt-6 flex justify-center">
            <Link
              href="/articles"
              className="inline-flex items-center gap-2 rounded-lg bg-[#176B45] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#104B34]"
            >
              <ArrowLeft className="h-4 w-4" />
              সংবাদ তালিকায় ফিরুন
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const safeArticle: IArticle = {
    articleId: article.articleId,
    title: article.title,
    subtitle: article.subtitle,
    excerpt: article.excerpt,
    content: article.content,
    language: article.language,
    newsType: article.newsType,
    priority: article.priority,
    thumbnail: article.thumbnail,
    thumbnailPublicId: article.thumbnailPublicId,
    thumbnailCaption: article.thumbnailCaption,
    gallery: article.gallery ?? [],
    videoUrl: article.videoUrl,
    source: article.source,
    reporterName: article.reporterName,
    editorName: article.editorName,
    tags: article.tags ?? [],
    division: article.division,
    district: article.district,
    upazila: article.upazila,
    address: article.address,
    isBreaking: article.isBreaking,
    isFeatured: article.isFeatured,
    status: article.status,
    publishedAt: article.publishedAt,
    views: article.views,
    socialLinks: article.socialLinks,
    categoryId: article.categoryId,
    authorId: article.authorId,
    category: article.category,
    author: article.author,
    relatedArticles: article.relatedArticles,
    secondaryCategoryIds: article.secondaryCategoryIds ?? [],
    createdAt: article.createdAt,
    updatedAt: article.updatedAt,
  };

  const statusBadge = getStatusBadgeStyle(safeArticle.status);
  const galleryImages = safeArticle.gallery ?? [];
  const uniqueTags = safeArticle.tags.filter(
    (tag: string, index: number, self: string[]) => self.indexOf(tag) === index,
  );
  const activeSocialLinks =
    safeArticle.socialLinks && typeof safeArticle.socialLinks === "object"
      ? Object.entries(safeArticle.socialLinks).filter(
          ([_, url]) => typeof url === "string" && url.trim().length > 0,
        )
      : [];

  return (
    <div className="space-y-6 p-4 md:p-6">
      {/* Top Bar */}
      <div className="flex flex-col gap-4 rounded-xl border border-[#dfe7e0] bg-white p-4 shadow-2xs sm:flex-row sm:items-center sm:justify-between md:px-6">
        <div className="space-y-1">
          <Link
            href="/articles"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#176B45] transition hover:text-[#104B34]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            সকল সংবাদের তালিকায় ফিরুন
          </Link>
          <h1 className="text-xl font-bold text-[#172D24] sm:text-2xl">
            সংবাদের বিস্তারিত তথ্য
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-bold ${statusBadge.className}`}
          >
            {statusBadge.label}
          </span>

          <Link
            href={`/articles/edit/${safeArticle.articleId}`}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#176B45] px-4 text-sm font-semibold text-white transition hover:bg-[#104B34]"
          >
            <Edit3 className="h-4 w-4" />
            সম্পাদনা করুন
          </Link>
        </div>
      </div>

      {/* Quick Summary Cards */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-xl border border-[#dfe7e0] bg-white p-4 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-medium text-[#68766d]">
            <span>মোট পাঠক</span>
            <Eye className="h-4 w-4 text-[#176B45]" />
          </div>
          <p className="mt-2 text-2xl font-bold text-[#172D24]">
            {toBanglaNumber(safeArticle.views)}
          </p>
        </div>

        <div className="rounded-xl border border-[#dfe7e0] bg-white p-4 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-medium text-[#68766d]">
            <span>ব্রেকিং নিউজ</span>
            <Flame className="h-4 w-4 text-rose-600" />
          </div>
          <div className="mt-2">
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold ${
                safeArticle.isBreaking
                  ? "bg-rose-100 text-rose-700"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {safeArticle.isBreaking ? "সক্রিয়" : "নিষ্ক্রিয়"}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-[#dfe7e0] bg-white p-4 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-medium text-[#68766d]">
            <span>ফিচার্ড সংবাদ</span>
            <Star className="h-4 w-4 text-amber-500" />
          </div>
          <div className="mt-2">
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold ${
                safeArticle.isFeatured
                  ? "bg-amber-100 text-amber-800"
                  : "bg-gray-100 text-gray-600"
              }`}
            >
              {safeArticle.isFeatured ? "সক্রিয়" : "নিষ্ক্রিয়"}
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-[#dfe7e0] bg-white p-4 shadow-2xs">
          <div className="flex items-center justify-between text-xs font-medium text-[#68766d]">
            <span>তৈরির তারিখ</span>
            <Calendar className="h-4 w-4 text-[#176B45]" />
          </div>
          <p className="mt-2 text-sm font-bold text-[#172D24]">
            {formatBanglaDateTime(safeArticle.createdAt)}
          </p>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Left / Main Column */}
        <div className="space-y-6 xl:col-span-2">
          {/* Headline & Excerpt */}
          <section className="rounded-xl border border-[#dfe7e0] bg-white p-5 shadow-2xs md:p-6">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-[#176B45]/10 px-2.5 py-1 text-xs font-bold text-[#176B45]">
                {safeArticle.category?.name || "বিভাগহীন"}
              </span>
              {safeArticle.category?.slug && (
                <span className="rounded-md bg-[#f5f7f5] px-2.5 py-1 font-mono text-xs text-[#68766d]">
                  /{safeArticle.category.slug}
                </span>
              )}
            </div>

            <h2 className="text-xl font-bold leading-snug text-[#172D24] sm:text-2xl">
              {safeArticle.title}
            </h2>

            {safeArticle.subtitle && (
              <p className="mt-2 text-base font-medium text-[#405348]">
                {safeArticle.subtitle}
              </p>
            )}

            {safeArticle.excerpt && (
              <div className="mt-4 rounded-lg border-l-4 border-[#F5C542] bg-[#f5f8f5] p-4">
                <p className="text-xs font-bold text-[#176B45]">সংক্ষিপ্তসার</p>
                <p className="mt-1 text-sm leading-relaxed text-[#26352d]">
                  {safeArticle.excerpt}
                </p>
              </div>
            )}
          </section>

          {/* Media Section */}
          <section className="rounded-xl border border-[#dfe7e0] bg-white p-5 shadow-2xs md:p-6">
            <div className="mb-4 flex items-center gap-2 border-b border-[#dfe7e0] pb-3">
              <ImageIcon className="h-4 w-4 text-[#176B45]" />
              <h3 className="text-base font-bold text-[#172D24]">
                ছবি ও মাল্টিমিডিয়া
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {safeArticle.thumbnail && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#68766d]">
                    মূল থাম্বনেইল ছবি
                  </p>
                  <div className="overflow-hidden rounded-lg border border-[#dfe7e0] bg-[#f5f7f5]">
                    <img
                      src={safeArticle.thumbnail}
                      alt={safeArticle.title}
                      className="h-52 w-full object-cover"
                    />
                  </div>
                  {safeArticle.thumbnailCaption && (
                    <p className="text-xs text-[#68766d]">
                      ক্যাপশন: {safeArticle.thumbnailCaption}
                    </p>
                  )}
                </div>
              )}

              {galleryImages.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold text-[#68766d]">
                      গ্যালারি ({toBanglaNumber(galleryImages.length)}টি ছবি)
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {galleryImages.slice(0, 4).map((img, idx) => (
                      <div
                        key={idx}
                        className="overflow-hidden rounded-lg border border-[#dfe7e0] bg-[#f5f7f5]"
                      >
                        <img
                          src={img}
                          alt={`গ্যালারি ছবি ${toBanglaNumber(idx + 1)}`}
                          className="h-24 w-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  {galleryImages.length > 4 && (
                    <p className="text-xs font-medium text-[#68766d]">
                      +{toBanglaNumber(galleryImages.length - 4)}টি অতিরিক্ত ছবি
                      রয়েছে
                    </p>
                  )}
                </div>
              )}
            </div>

            {safeArticle.videoUrl && (
              <div className="mt-5 border-t border-[#dfe7e0] pt-4">
                <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#68766d]">
                  <Video className="h-4 w-4 text-[#176B45]" />
                  সংযুক্ত ভিডিও লিংক
                </p>
                <a
                  href={safeArticle.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#dfe7e0] bg-[#f9fbf9] px-4 py-2.5 text-xs font-semibold text-[#172D24] transition hover:border-[#176B45] hover:bg-[#eaf1ec] hover:text-[#176B45]"
                >
                  <svg
                    className="h-4 w-4 text-[#FF0000]"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fill="currentColor"
                      d="M2.05 2.05h1.75l1.84 10.25L12 18l6-4L14 8l2.23 5.45L21.95 2l-4.9 1.65L12 15l-6.9-2.36L5.05 3.75L2.05 2.05z"
                    />
                  </svg>
                  ভিডিও দেখুন
                </a>
              </div>
            )}
          </section>

          {/* Full Content */}
          <section className="rounded-xl border border-[#dfe7e0] bg-white p-5 shadow-2xs md:p-6">
            <div className="mb-4 flex items-center gap-2 border-b border-[#dfe7e0] pb-3">
              <FileText className="h-4 w-4 text-[#176B45]" />
              <h3 className="text-base font-bold text-[#172D24]">
                সম্পূর্ণ সংবাদ
              </h3>
            </div>

            <div className="rounded-lg bg-[#f9fbf9] p-4 text-sm leading-relaxed text-[#26352d] whitespace-pre-line">
              {safeArticle.content || "সংবাদের মূল বিষয়বস্তু পাওয়া যায়নি।"}
            </div>
          </section>
        </div>

        {/* Right / Metadata Column */}
        <div className="space-y-6">
          {/* Metadata & Classification */}
          <section className="rounded-xl border border-[#dfe7e0] bg-white p-5 shadow-2xs">
            <div className="mb-4 flex items-center gap-2 border-b border-[#dfe7e0] pb-3">
              <Layers className="h-4 w-4 text-[#176B45]" />
              <h3 className="text-base font-bold text-[#172D24]">
                প্রকাশনা ও শ্রেণিবিন্যাস
              </h3>
            </div>

            <dl className="space-y-3 text-sm">
              <div className="flex items-start justify-between gap-3 border-b border-[#f0f3f0] pb-2.5">
                <dt className="text-[#68766d]">সংবাদ আইডি</dt>
                <dd className="break-all font-mono text-xs font-medium text-[#172D24]">
                  {safeArticle.articleId}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3 border-b border-[#f0f3f0] pb-2.5">
                <dt className="text-[#68766d]">সংবাদের ধরন</dt>
                <dd className="font-semibold text-[#172D24]">
                  {safeArticle.newsType || "—"}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3 border-b border-[#f0f3f0] pb-2.5">
                <dt className="text-[#68766d]">ভাষা</dt>
                <dd className="font-semibold text-[#172D24]">
                  {safeArticle.language || "—"}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3 border-b border-[#f0f3f0] pb-2.5">
                <dt className="text-[#68766d]">অগ্রাধিকার</dt>
                <dd className="font-semibold text-[#172D24]">
                  {safeArticle.priority || "—"}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3">
                <dt className="text-[#68766d]">উৎস</dt>
                <dd className="font-semibold text-[#172D24]">
                  {safeArticle.source || "—"}
                </dd>
              </div>
            </dl>
          </section>

          {/* Location */}
          <section className="rounded-xl border border-[#dfe7e0] bg-white p-5 shadow-2xs">
            <div className="mb-4 flex items-center gap-2 border-b border-[#dfe7e0] pb-3">
              <MapPin className="h-4 w-4 text-[#176B45]" />
              <h3 className="text-base font-bold text-[#172D24]">
                অবস্থান তথ্য
              </h3>
            </div>

            <div className="space-y-2.5 text-sm">
              <p className="font-medium text-[#172D24]">
                <span className="text-[#68766d]">বিভাগ / জেলা / উপজেলা: </span>
                {safeArticle.division || "—"} / {safeArticle.district || "—"} /{" "}
                {safeArticle.upazila || "—"}
              </p>

              {safeArticle.address && (
                <p className="text-xs leading-relaxed text-[#68766d]">
                  <span className="font-semibold text-[#26352d]">ঠিকানা: </span>
                  {safeArticle.address}
                </p>
              )}
            </div>
          </section>

          {/* Credits */}
          <section className="rounded-xl border border-[#dfe7e0] bg-white p-5 shadow-2xs">
            <div className="mb-4 flex items-center gap-2 border-b border-[#dfe7e0] pb-3">
              <User className="h-4 w-4 text-[#176B45]" />
              <h3 className="text-base font-bold text-[#172D24]">
                সংশ্লিষ্ট ব্যক্তিবর্গ
              </h3>
            </div>

            <dl className="space-y-3 text-sm">
              <div className="flex items-center justify-between gap-3 border-b border-[#f0f3f0] pb-2.5">
                <dt className="text-[#68766d]">লেখক</dt>
                <dd className="font-semibold text-[#172D24]">
                  {safeArticle.author?.fullName || "—"}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3 border-b border-[#f0f3f0] pb-2.5">
                <dt className="text-[#68766d]">প্রতিবেদক</dt>
                <dd className="font-medium text-[#26352d]">
                  {safeArticle.reporterName || "—"}
                </dd>
              </div>

              <div className="flex items-center justify-between gap-3">
                <dt className="text-[#68766d]">সম্পাদক</dt>
                <dd className="font-medium text-[#26352d]">
                  {safeArticle.editorName || "—"}
                </dd>
              </div>
            </dl>
          </section>

          {/* Tags & Social Links */}
          <section className="rounded-xl border border-[#dfe7e0] bg-white p-5 shadow-2xs">
            <div className="mb-4 flex items-center gap-2 border-b border-[#dfe7e0] pb-3">
              <Tag className="h-4 w-4 text-[#176B45]" />
              <h3 className="text-base font-bold text-[#172D24]">
                ট্যাগ ও সামাজিক যোগাযোগ
              </h3>
            </div>

            <div className="space-y-4">
              <div>
                <p className="mb-2 text-xs font-semibold text-[#68766d]">
                  ট্যাগসমূহ
                </p>
                {uniqueTags.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {uniqueTags.map((tag: string) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[#dfe7e0] bg-[#f5f8f5] px-2.5 py-1 text-xs font-medium text-[#26352d]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-[#68766d]">কোনো ট্যাগ যুক্ত নেই</p>
                )}
              </div>

              <div className="border-t border-[#f0f3f0] pt-3">
                <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#68766d]">
                  <Share2 className="h-3.5 w-3.5 text-[#176B45]" />
                  সামাজিক যোগাযোগ লিংক
                </p>
                {activeSocialLinks.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {activeSocialLinks.map(([platform, url]) => (
                      <a
                        key={platform}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={platform}
                        title={platform}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#dfe7e0] bg-[#f9fbf9] px-3 py-1.5 text-xs font-semibold text-[#26352d] transition hover:border-[#176B45] hover:bg-[#eaf1ec] hover:text-[#176B45]"
                      >
                        <Globe className="h-3.5 w-3.5 text-[#176B45]" />
                        <span>{platform}</span>
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-[#68766d]">কোনো লিংক যুক্ত নেই</p>
                )}
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* Bottom Action Bar */}
      <div className="flex flex-col gap-3 rounded-xl border border-[#dfe7e0] bg-white p-4 shadow-2xs sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/articles"
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#dfe7e0] bg-[#f9fbf9] px-5 text-sm font-semibold text-[#26352d] transition hover:bg-[#eaf1ec]"
        >
          <ArrowLeft className="h-4 w-4" />
          সংবাদ তালিকায় ফিরে যান
        </Link>

        <Link
          href={`/articles/edit/${safeArticle.articleId}`}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-[#176B45] px-5 text-sm font-bold text-white transition hover:bg-[#104B34]"
        >
          <Edit3 className="h-4 w-4" />
          সংবাদ সম্পাদনা করুন
        </Link>
      </div>
    </div>
  );
}
