"use client";

import { useState } from "react";
import { ImageOff } from "lucide-react";

import { cn } from "@/lib/utils";

interface ArticleThumbnailProps {
  src?: string | null;
  alt: string;
  className?: string;
  imageClassName?: string;
  loading?: "lazy" | "eager";
}

/**
 * Public article thumbnail with a safe fallback.
 *
 * Covers both an empty/missing `thumbnail` value and a broken image URL so a
 * card never renders an empty white box or a broken-image icon.
 */
export default function ArticleThumbnail({
  src,
  alt,
  className,
  imageClassName,
  loading = "lazy",
}: ArticleThumbnailProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  const thumbnail = src?.trim() ?? "";
  const showImage = thumbnail.length > 0 && thumbnail !== failedSrc;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-none bg-gray-100",
        className,
      )}
    >
      {showImage ? (
        // biome-ignore lint/performance/noImgElement: Cloudinary thumbnails follow the existing public article card convention
        <img
          src={thumbnail}
          alt={alt}
          loading={loading}
          onError={() => setFailedSrc(thumbnail)}
          className={cn("h-full w-full object-cover", imageClassName)}
        />
      ) : (
        <div
          aria-label="সংবাদের ছবি পাওয়া যায়নি"
          className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F0F6F1] to-[#E3EEE7] text-[#176B45]/50"
        >
          <ImageOff className="h-6 w-6 sm:h-8 sm:w-8" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}
