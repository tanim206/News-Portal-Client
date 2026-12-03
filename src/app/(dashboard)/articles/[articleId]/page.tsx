"use client";

import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { Eye, Loader2, ArrowLeft } from "lucide-react";

import { useGetAdminArticle } from "@/hooks/article.hook";

import type { IArticle } from "@/types";

interface ArticleDetailsPageProps {
  params: Promise<{
    articleId: string;
  }>;
}

// Compute status badge class string
const getStatusBadgeClass = (status: string) => {
  if (status === "PUBLISHED") return "bg-green-100 text-green-800";
  if (status === "PENDING") return "bg-yellow-100 text-yellow-800";
  if (status === "DRAFT") return "bg-blue-100 text-blue-800";
  return "bg-red-100 text-red-800";
};

export default function ArticleDetailsPage({
  params,
}: ArticleDetailsPageProps) {
  const { articleId } = useParams() as { articleId: string };
  const router = useRouter();

  const { data: article, isLoading, isError } = useGetAdminArticle(articleId);

  if (isLoading) {
    return (
      <div className="flex min-h-64 items-center justify-center">
        <Loader2 className="h-7 w-7 animate-spin text-[#176B45]" />
      </div>
    );
  }

  if (isError || !article) {
    return (
      <div className="p-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Article not found
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          The article could not be loaded. It may have been deleted or archived.
        </p>
        <Link
          href="/dashboard/articles"
          className="mt-4 inline-block text-sm font-medium text-[#176B45]"
        >
          Back to Articles
        </Link>
      </div>
    );
  }

  // Safely extract article data with fallbacks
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

  // Compute status badge class once
  const statusBadgeClass = getStatusBadgeClass(safeArticle.status);

  // Gallery images - ensure non-null array
  const galleryImages = safeArticle.gallery ?? [];

  return (
    <div className="space-y-6 p-4 md:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/articles"
          className="mb-4 sm:mb-0 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#176B45]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Articles
        </Link>

        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
          Article Details
        </h1>
      </div>

      {/* Article Header - basic info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div>
          <p className="text-sm text-gray-500">Article ID</p>
          <p className="mt-1 font-mono text-gray-900">{safeArticle.articleId}</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Views</p>
          <p className="mt-1 font-medium text-gray-900">{safeArticle.views.toLocaleString()}</p>
        </div>
      </div>

      {/* Status & Flags */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        <div>
          <p className="text-xs text-gray-500">Status</p>
          <p className="mt-1 font-medium {statusBadgeClass}">
            {safeArticle.status}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500">News Type</p>
          <p className="mt-1 font-medium text-gray-900">
            {safeArticle.newsType}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Language</p>
          <p className="mt-1 font-medium text-gray-900">{safeArticle.language}</p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Priority</p>
          <p className="mt-1 font-medium text-gray-900">{safeArticle.priority}</p>
        </div>
      </div>

      {/* Breaking & Featured Flags */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <div>
          <p className="text-xs text-gray-500">Breaking</p>
          <p className="mt-1 rounded-full bg-red-100 text-red-800 px-2 py-1 text-xs font-medium">
            {safeArticle.isBreaking ? "Yes" : "No"}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Featured</p>
          <p className="mt-1 rounded-full bg-amber-100 text-amber-800 px-2 py-1 text-xs font-medium">
            {safeArticle.isFeatured ? "Yes" : "No"}
          </p>
        </div>
      </div>

      {/* Basic & Editorial Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div>
          <p className="text-sm text-gray-500">Title</p>
          <p className="mt-1 text-2xl font-bold text-gray-900">{safeArticle.title}</p>

          {safeArticle.subtitle && (
            <p className="mt-2 text-sm text-gray-600">{safeArticle.subtitle}</p>
          )}
        </div>

        <div>
          <p className="text-sm text-gray-500">Excerpt</p>
          <p className="mt-1 text-gray-700 line-clamp-3">{safeArticle.excerpt}</p>
        </div>
      </div>

      {/* Categories & Location */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div>
          <p className="text-sm text-gray-500">Primary Category</p>
          {safeArticle.category?.name ? (
            <div className="mt-1 flex items-center gap-2">
              <span className="inline-flex rounded-md bg-blue-100 text-blue-800 text-xs font-medium">
                {safeArticle.category?.name}
              </span>
              <span className="text-xs text-blue-600">{safeArticle.category?.slug}</span>
            </div>
          ) : (
            <span className="text-gray-500">—</span>
          )}
        </div>

        <div>
          <p className="text-sm text-gray-500">Division / District / Upazila</p>
          <p className="mt-1 text-gray-700">
            {safeArticle.division || "—"} /
            {safeArticle.district || "—"} /
            {safeArticle.upazila || "—"}
          </p>

          {safeArticle.address && (
            <p className="mt-2 text-sm text-gray-600">Address: {safeArticle.address}</p>
          )}
        </div>
      </div>

      {/* Credits & Social Links */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div>
          <p className="text-sm text-gray-500">Author</p>
          <p className="mt-1 font-medium text-gray-900">
            {safeArticle.author?.fullName || "—"}
          </p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Reporter</p>
          <p className="mt-1 text-gray-700">{safeArticle.reporterName || "—"}</p>
        </div>

        <div>
          <p className="text-sm text-gray-500">Editor</p>
          <p className="mt-1 text-gray-700">{safeArticle.editorName || "—"}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
        <div>
          <p className="text-xs text-gray-500">Source</p>
          <p className="mt-1 text-gray-700">{safeArticle.source || "—"}</p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Social Links</p>
          {safeArticle.socialLinks && typeof safeArticle.socialLinks === "object"
            ? Object.entries(safeArticle.socialLinks)
                .filter(([_, url]) => typeof url === "string" && url.trim().length > 0)
                .map(([platform, url]) => (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={platform}
                    title={platform}
                    className="flex h-6 w-6 rounded-full items-center justify-center text-gray-500 hover:text-[#176B45]"
                  >
                    {/* Simple icon placeholder - would use specific icons based on platform */}
                    <span className="text-xs">
                      {platform.substring(0, 3)}
                    </span>
                  </a>
                ))
            : <span className="text-gray-500">—</span>}
        </div>

        <div>
          <p className="text-xs text-gray-500">Tags</p>
          <div className="mt-1 flex flex-wrap gap-1.5">
            {safeArticle.tags
              .filter(
                (tag: string, index: number, self: string[]) =>
                  self.indexOf(tag) === index,
              )
              .map((tag: string) => (
                <span
                  key={tag}
                  className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-600"
                >
                  #{tag}
                </span>
              ))}
          </div>
        </div>
      </div>

      {/* Media & Gallery */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Thumbnail */}
        <div>
          <p className="text-sm text-gray-500">Thumbnail</p>
          {safeArticle.thumbnail && (
            <img
              src={safeArticle.thumbnail}
              alt={safeArticle.title}
              className="mt-2 w-full h-48 object-cover rounded-md"
            />
          )}
          {safeArticle.thumbnailCaption && (
            <p className="mt-1 text-xs text-gray-500">{safeArticle.thumbnailCaption}</p>
          )}
        </div>

        {/* Gallery images */}
        const galleryImages = safeArticle.gallery ?? [];

        {galleryImages.length > 0 && (
          <div>
            <p className="text-sm text-gray-500">Gallery</p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {galleryImages.slice(0, 4).map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`Gallery image ${idx + 1}`}
                  className="w-full h-24 object-cover rounded-md"
                />
              ))}
            </div>
            {galleryImages.length > 4 && (
              <p className="mt-1 text-xs text-gray-500">
                {galleryImages.length > 4 && (
                <p className="mt-1 text-xs text-gray-500">
                  +{galleryImages.length - 4} more
                </p>
              )}
              </p>
            )}
          </div>
        )}

        {/* Video URL */}
        {safeArticle.videoUrl && (
          <div>
            <p className="text-sm text-gray-500">Video URL</p>
            <a
              href={safeArticle.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 rounded-md border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              <svg
                className="h-4 w-4 text-[#FF0000]"
                viewBox="0 0 24 24"
              >
                <path
                  fill="currentColor"
                  d="M2.05 2.05h1.75l1.84 10.25L12 18l6-4L14 8l2.23 5.45L21.95 2l-4.9 1.65L12 15l-6.9-2.36L5.05 3.75L2.05 2.05z"
                />
              </svg>
              Watch on YouTube
            </a>
          </div>
        )}
      </div>

      {/* Full Content */}
      <div className="mt-8 p-6 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600">
          Full Content
        </p>
        <div className="mt-4 text-gray-900 line-clamp-20">
          {safeArticle.content}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex gap-3">
        <Link
          href="/articles"
          className="flex-1 rounded-lg bg-gray-100 px-4 py-2 text-sm text-gray-600 hover:bg-gray-200 hover:text-gray-900"
        >
          <span className="align-middle">Back to Articles</span>
        </Link>

        <Link
          href={`/articles/edit/${safeArticle.articleId}`}
          className="flex-1 rounded-lg bg-[#176B45] px-4 py-2 text-sm font-medium text-white hover:bg-[#104B34]"
        >
          <span className="align-middle">Edit Article</span>
        </Link>
      </div>
    </div>
  );
}