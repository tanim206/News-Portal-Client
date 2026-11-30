import Link from "next/link";
import type { IArticle } from "@/types";

interface Props {
  article: IArticle;
}

export default function SmallArticleCard({ article }: Props) {
  const excerpt =
    (article as unknown as { excerpt?: string; content?: string }).excerpt ??
    (article as unknown as { excerpt?: string; content?: string }).content ??
    "";

  return (
    <article className="group h-full w-full">
      <Link
        href={`/article/${article.articleId}`}
        className="flex h-full flex-col overflow-hidden bg-white shadow-sm ring-1 ring-gray-200/80 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:ring-[#176B45]/30"
      >
        {/* Image — fixed aspect ratio so every card looks identical */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
          <img
            src={article.thumbnail}
            alt={article.title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        </div>

        {/* Content: Title → Excerpt → Date */}
        <div className="flex flex-1 flex-col px-4 py-4 sm:px-5 sm:py-5">
          <span className="inline-flex w-fit items-center rounded-full bg-[#176B45]/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#176B45]">
            {article.category?.name ?? "সংবাদ"}
          </span>

          <h3 className="mt-2 line-clamp-2 text-[15px] font-bold leading-6 text-gray-800 transition-colors duration-200 group-hover:text-[#176B45] sm:text-base sm:leading-7">
            {article.title}
          </h3>

          <p className="mt-2 line-clamp-3 text-sm leading-6 text-gray-600 sm:leading-7">
            {excerpt || "বিস্তারিত পড়তে সংবাদে ক্লিক করুন।"}
          </p>

          {/* Date pinned to the bottom */}
          <div className="mt-auto flex items-center gap-2 pt-4">
            <span className="h-1.5 w-1.5 rounded-full bg-[#176B45]" />
            <time
              dateTime={article.createdAt}
              className="text-xs font-medium text-gray-500"
            >
              {new Date(article.createdAt).toLocaleDateString("bn-BD")}
            </time>
          </div>
        </div>
      </Link>
    </article>
  );
}
