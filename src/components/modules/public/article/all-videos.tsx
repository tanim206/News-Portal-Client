"use client";

import { useState } from "react";
import Link from "next/link";
import { LuYoutube, LuPlay } from "react-icons/lu";

import { useGetAllPublishedArticles } from "@/hooks/article.hook";
import type { IArticle } from "@/types";

function getYouTubeVideoId(url?: string | null): string | null {
  if (!url) return null;

  try {
    const parsedUrl = new URL(url);
    const hostname = parsedUrl.hostname.toLowerCase();

    let videoId: string | null = null;

    if (hostname === "youtu.be" || hostname === "www.youtu.be") {
      videoId = parsedUrl.pathname.split("/")[1];
    } else if (
      [
        "youtube.com",
        "www.youtube.com",
        "m.youtube.com",
        "youtube-nocookie.com",
        "www.youtube-nocookie.com",
      ].includes(hostname)
    ) {
      if (parsedUrl.pathname === "/watch") {
        videoId = parsedUrl.searchParams.get("v");
      } else {
        const match = parsedUrl.pathname.match(
          /^\/(embed|shorts|live)\/([a-zA-Z0-9_-]{11})/,
        );

        videoId = match?.[2] ?? null;
      }
    }

    return videoId && /^[a-zA-Z0-9_-]{11}$/.test(videoId) ? videoId : null;
  } catch {
    return null;
  }
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("bn-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });
}

function VideoCard({ article }: { article: IArticle }) {
  const [playing, setPlaying] = useState(false);

  const videoId = getYouTubeVideoId(article.videoUrl);

  if (!videoId) return null;

  return (
    <article className="group overflow-hidden border border-gray-200 bg-white transition">
      {/* VIDEO */}
      <div className="relative aspect-video overflow-hidden bg-black">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
            title={article.title}
            className="absolute inset-0 h-full w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`${article.title} ভিডিও চালান`}
            className="absolute inset-0 h-full w-full"
          >
            <img
              src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
              alt={article.title}
              className="h-full w-full object-cover transition-transform duration-500 "
              loading="lazy"
            />

            <span className="absolute inset-0 flex items-center justify-center bg-black/20 transition group-hover:bg-black/35">
              <span className="flex size-14 items-center justify-center rounded-full bg-red-600 text-white shadow-lg transition group-hover:scale-110">
                <LuPlay size={27} fill="currentColor" />
              </span>
            </span>
          </button>
        )}
      </div>

      {/* VIDEO INFORMATION */}
      <div className="p-4">
        <Link
          href={`/article/${article.articleId}`}
          className="line-clamp-2 text-base font-bold leading-snug text-gray-900 transition hover:text-[#176B45]"
        >
          {article.title}
        </Link>

        {/* <div className="mt-3 flex items-center justify-between gap-2">
          <time dateTime={article.createdAt} className="text-xs text-gray-500">
            {formatDate(article.createdAt)}
          </time>
        </div> */}
      </div>
    </article>
  );
}

export default function AllVideos() {
  const [page, setPage] = useState(1);
  const limit = 12;

  const { data, isLoading, isError } = useGetAllPublishedArticles({
    page,
    limit,
  });

  const articles = data?.articles ?? [];

  const videoArticles = articles.filter(
    (article) => article.videoUrl && getYouTubeVideoId(article.videoUrl),
  );

  const totalPages = data?.meta.totalPages ?? 0;

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="animate-pulse overflow-hidden rounded-xl border border-gray-200"
          >
            <div className="aspect-video bg-gray-200" />
            <div className="space-y-3 p-4">
              <div className="h-4 w-full rounded bg-gray-200" />
              <div className="h-3 w-1/2 rounded bg-gray-200" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <p className="py-10 text-center hidden text-sm text-red-500">
        ভিডিও লোড করা যায়নি। আবার চেষ্টা করুন।
      </p>
    );
  }

  return (
    <section>
      {/* HEADER */}
      <div className="mb-6 flex items-center justify-between border-b-2 border-[#176B45]">
        <h1 className="relative inline-flex items-center bg-[#176B45] px-5 py-2.5 text-xl font-bold text-white">
          ভিডিও গ্যালারি
          <span className="absolute right-0 top-0 h-full w-2 translate-x-full bg-[#F5C542]" />
        </h1>
      </div>

      {/* VIDEO GRID */}
      {videoArticles.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videoArticles.map((article) => (
            <VideoCard key={article.articleId} article={article} />
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-gray-300 py-16 text-center">
          <LuYoutube className="mx-auto mb-3 text-gray-300" size={42} />
          <p className="text-sm text-gray-500">
            এই পেজে কোনো ভিডিও পাওয়া যায়নি।
          </p>
        </div>
      )}

      {/* PAGINATION */}
      {/* {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((prev) => prev - 1)}
            className="rounded-md border border-[#176B45] px-4 py-2 text-sm font-semibold text-[#176B45] transition hover:bg-[#176B45] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            আগের পেজ
          </button>

          <span className="text-sm font-medium text-gray-600">
            {page} / {totalPages}
          </span>

          <button
            type="button"
            disabled={page >= totalPages}
            onClick={() => setPage((prev) => prev + 1)}
            className="rounded-md border border-[#176B45] px-4 py-2 text-sm font-semibold text-[#176B45] transition hover:bg-[#176B45] hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            পরের পেজ
          </button>
        </div>
      )} */}
    </section>
  );
}
