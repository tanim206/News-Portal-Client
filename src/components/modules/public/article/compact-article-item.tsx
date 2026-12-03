import Link from "next/link";
import type { IArticle } from "@/types";

interface CompactArticleItemProps {
  article: IArticle;
}

export default function CompactArticleItem({
  article,
}: CompactArticleItemProps) {
  return (
    <article className="group border-t border-gray-100 pt-3.5 first:border-t-0 first:pt-0">
      <Link
        href={`/article/${article.articleId}`}
        className="flex items-start gap-3"
      >
        <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-sm bg-gray-100">
          <img
            src={article.thumbnail}
            alt={article.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>

        <h3 className="line-clamp-2 flex-1 text-sm font-semibold leading-snug text-gray-800 transition-colors duration-200 group-hover:text-[#176B45]">
          {article.title}
        </h3>
      </Link>
    </article>
  );
}
