import Link from "next/link";
import { Calendar } from "lucide-react";

import type { IArticle } from "@/types";

interface Props {
  article: IArticle;
}

export default function ListArticleCard({ article }: Props) {
  const formattedDate = new Date(article.createdAt).toLocaleDateString(
    "bn-BD",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    },
  );

  return (
    <article className="group w-full">
      <Link
        href={`/article/${article.articleId}`}
        className="flex h-full flex-col p-3 transition-all duration-200 ease-out border-b sm:p-4"
      >
        {/* Article Content */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Title */}
          <h3 className="line-clamp-2 text-[15px] font-bold leading-6 text-[#172D24] transition-colors duration-200 group-hover:text-[#176B45] sm:text-base">
            {article.title}
          </h3>

          {/* Excerpt — Same font size as Title */}
          {article.excerpt && (
            <p className="mt-2 line-clamp-2 text-[15px] font-normal leading-6 text-gray-500 sm:text-base">
              {article.excerpt}
            </p>
          )}

          {/* Date */}
          <div className="mt-auto flex items-center gap-1.5">
            <time
              dateTime={article.createdAt}
              className="text-xs font-medium text-gray-500"
            >
              {formattedDate}
            </time>
          </div>
        </div>
      </Link>
    </article>
  );
}
