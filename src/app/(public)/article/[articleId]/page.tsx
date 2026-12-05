"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LuLink, LuCheck } from "react-icons/lu";
import {
  FaFacebookF,
  FaInstagram,
  FaWhatsapp,
  FaXTwitter,
} from "react-icons/fa6";

import { getSinglePublishedArticle } from "@/api/article.api";
import ArticleContent from "@/components/modules/public/article/article-content";

import type { IArticle } from "@/types";
import YouTubeVideoPlayer from "@/components/common/youtube-video-player";

interface ArticleDetailsPageProps {
  params: Promise<{
    articleId: string;
  }>;
}

const SOCIAL_META: Record<
  string,
  {
    label: string;
    Icon: React.ComponentType<{ size?: number }>;
    color: string;
  }
> = {
  facebook: {
    label: "Facebook",
    Icon: FaFacebookF,
    color: "bg-[#1877F2] text-white",
  },
  twitter: {
    label: "Twitter / X",
    Icon: FaXTwitter,
    color: "bg-[#111111] text-white",
  },
  x: {
    label: "X",
    Icon: FaXTwitter,
    color: "bg-[#111111] text-white",
  },
  instagram: {
    label: "Instagram",
    Icon: FaInstagram,
    color: "bg-[#E4405F] text-white",
  },
  whatsapp: {
    label: "WhatsApp",
    Icon: FaWhatsapp,
    color: "bg-[#25D366] text-white",
  },
};

export default function ArticleDetailsPage({
  params,
}: ArticleDetailsPageProps) {
  const { articleId } = use(params);
  const router = useRouter();

  const [article, setArticle] = useState<IArticle | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  // FETCH ARTICLE
  useEffect(() => {
    let active = true;

    const fetchArticle = async () => {
      try {
        const data = await getSinglePublishedArticle(articleId);

        if (active) {
          setArticle(data);
        }
      } catch {
        if (active) {
          router.replace("/404");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchArticle();

    return () => {
      active = false;
    };
  }, [articleId, router]);

  // DATE FORMATTER
  const formatDate = (date: string | Date) => {
    return new Date(date).toLocaleDateString("bn-BD", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Dhaka",
    });
  };

  // COPY ARTICLE LINK
  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Failed to copy article link:", error);
    }
  };

  // LOADING STATE
  if (loading) {
    return (
      <main className="container mx-auto max-w-5xl px-4 py-12">
        <div className="animate-pulse space-y-5">
          <div className="h-8 w-3/4 rounded bg-gray-100" />
          <div className="h-4 w-full rounded bg-gray-100" />
          <div className="h-72 w-full rounded bg-gray-100" />
          <div className="h-4 w-full rounded bg-gray-100" />
          <div className="h-4 w-5/6 rounded bg-gray-100" />
        </div>
      </main>
    );
  }

  if (!article) return null;

  // SOCIAL LINKS
  const validSocialLinks = article.socialLinks
    ? Object.entries(article.socialLinks).filter(
        (entry): entry is [string, string] =>
          typeof entry[1] === "string" &&
          entry[1].trim().length > 0 &&
          ["facebook", "twitter", "x", "instagram", "whatsapp"].includes(
            entry[0].toLowerCase(),
          ),
      )
    : [];

  return (
    <main className="container mx-auto max-w-5xl bg-white px-4 py-8">
      {/* ARTICLE HEADER */}
      <div className="mb-5">
        <p className="text-sm font-semibold text-[#176B45]">
          {article.category?.name}
        </p>

        <h1 className="mt-2 text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
          {article.title}
        </h1>

        {article.excerpt && (
          <p className="mt-3 text-base leading-relaxed text-gray-600 md:text-lg">
            {article.excerpt}
          </p>
        )}
      </div>

      {/* AUTHOR & SOCIAL SHARE */}
      <div className="mb-4 flex flex-col gap-4 border-y border-gray-200 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        {/* AUTHOR INFORMATION */}
        <div className="flex min-w-0 items-center gap-2">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E9EEF7] text-sm font-bold text-[#263B60]">
            ন
          </div>

          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-900">
              নিজস্ব প্রতিবেদক
            </p>

            <div className="mt-0.5 flex flex-wrap items-center gap-x-1 text-xs leading-relaxed text-gray-500">
              <span>প্রকাশিত:</span>

              <span className="font-medium text-gray-600">
                {formatDate(article.createdAt)}
              </span>

              <span className="text-gray-400">·</span>

              <span>আপডেট:</span>

              <span className="font-medium text-gray-600">
                {formatDate(article.updatedAt)}
              </span>
            </div>
          </div>
        </div>

        {/* SOCIAL SHARE */}
        <div className="flex shrink-0 items-center gap-1.5">
          {validSocialLinks.map(([platform, url]) => {
            const meta = SOCIAL_META[platform.toLowerCase()];

            if (!meta) return null;

            const Icon = meta.Icon;

            return (
              <a
                key={platform}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={meta.label}
                title={meta.label}
                className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full ${meta.color}`}
              >
                <Icon size={15} />
              </a>
            );
          })}

          {/* COPY LINK */}
          <button
            type="button"
            onClick={handleCopyLink}
            aria-label="Copy article link"
            title={copied ? "Copied!" : "Copy link"}
            className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition ${
              copied
                ? "bg-[#176B45] text-white"
                : "bg-[#E5E5E5] text-gray-800 hover:bg-gray-300"
            }`}
          >
            {copied ? <LuCheck size={15} /> : <LuLink size={15} />}
          </button>
        </div>
      </div>

      {/* ARTICLE THUMBNAIL */}
      {article.thumbnail && (
        <div className="overflow-hidden  bg-gray-100">
          <img
            src={article.thumbnail}
            alt={article.title}
            className="h-auto w-full object-cover"
          />
        </div>
      )}

      {/* THUMBNAIL CAPTION */}
      {article.thumbnailCaption?.trim() && (
        <p className="mt-2 text-xs text-gray-500">
          {article.thumbnailCaption}
        </p>
      )}

      {/* ARTICLE CONTENT */}
      <ArticleContent content={article.content} />

      {/* YOUTUBE VIDEO PLAYER */}
      {article.videoUrl && (
        <YouTubeVideoPlayer videoUrl={article.videoUrl} title={article.title} />
      )}

      {/* ARTICLE SOURCE */}
      {article.source && (
        <div className="mt-8 border-l-4 border-[#176B45] bg-gray-50 px-4 py-3">
          <p className="text-sm text-gray-600">
            সূত্র:{" "}
            <span className="font-semibold text-gray-800">
              {article.source}
            </span>
          </p>
        </div>
      )}

      {/* ARTICLE TAGS */}
      {article.tags?.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {article.tags
            .filter((tag, index, self) => self.indexOf(tag) === index)
            .map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[#F0F6F1] px-3 py-1 text-sm text-[#176B45] transition hover:bg-[#176B45] hover:text-white"
              >
                #{tag}
              </span>
            ))}
        </div>
      )}
    </main>
  );
}
