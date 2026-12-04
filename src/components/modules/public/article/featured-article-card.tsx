import Link from "next/link";
import { ArrowUpRight, Calendar } from "lucide-react";
import type { IArticle } from "@/types";

interface Props {
  article: IArticle;
}

export default function FeaturedArticleCard({ article }: Props) {
  const formattedDate = new Date(article.createdAt).toLocaleDateString(
    "bn-BD",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    },
  );

  return (
    <article className="group relative overflow-hidden rounded-xl border border-[#dfe7e0] bg-white shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#176B45]/40 hover:shadow-md">
      <Link href={`/article/${article.articleId}`} className="block">
        {/* Featured Image */}
        <div className="relative aspect-[16/9] overflow-hidden bg-[#eef2ef]">
          <img
            src={article.thumbnail}
            alt={article.title}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

          {/* Category Badge */}
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-md bg-[#F5C542] px-3 py-1 text-xs font-bold text-[#172D24] shadow-2xs">
            <span className="size-1.5 rounded-full bg-[#104B34]" />
            {article.category?.name ?? "নির্বাচিত"}
          </span>

          {/* Top-Right Hover Indicator */}
          <span className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full bg-white/90 text-[#172D24] opacity-0 shadow-xs transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100">
            <ArrowUpRight className="size-4 text-[#176B45]" />
          </span>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-7">
          <div className="mb-3 h-1 w-12 rounded-full bg-[#176B45] transition-all duration-300 group-hover:w-20 group-hover:bg-[#F5C542]" />

          <h2 className="text-xl font-bold leading-snug text-[#172D24] transition-colors duration-200 group-hover:text-[#176B45] sm:text-2xl md:text-4xl md:leading-[1.25]">
            {article.title}
          </h2>

          {article.excerpt && (
            <p className="mt-3.5 line-clamp-3 text-base leading-7 text-[#4c5c52] sm:text-lg">
              {article.excerpt}
            </p>
          )}

          {/* Meta & Action Footer */}
          <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#eef2ef] pt-4 text-sm text-[#68766d]">
            <div className="flex items-center gap-2 font-medium">
              <Calendar className="size-4 shrink-0 text-[#176B45]" />
              <time dateTime={article.createdAt}>{formattedDate}</time>
            </div>

            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#176B45] transition-transform duration-200 group-hover:translate-x-1 sm:text-sm">
              বিস্তারিত পড়ুন
              <ArrowUpRight className="size-4" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
