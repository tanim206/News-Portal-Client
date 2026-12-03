import Link from "next/link";
import type { IArticle } from "@/types";

interface Props {
  article: IArticle;
}

export default function SmallArticleCard({ article }: Props) {
  return (
    <article className="group w-full">
      <Link
        href={`/article/${article.articleId}`}
        className="block overflow-hidden border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#176B45]/30 hover:shadow-lg"
      >
        {/* Top Image */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
          <img
            src={article.thumbnail}
            alt={article.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        {/* Bottom Title */}
        <div className="p-3 sm:p-4">
          <h3 className="line-clamp-2 text-sm font-bold leading-6 text-gray-800 transition-colors duration-200 group-hover:text-[#176B45] sm:text-base sm:leading-7">
            {article.title}
          </h3>
        </div>
      </Link>
    </article>
  );
}
