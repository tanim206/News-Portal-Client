"use client";

import Link from "next/link";
import { useGetAllPublishedArticles } from "@/hooks/article.hook";
import type { IArticle } from "@/types";
import CompactArticleItem from "./compact-article-item";

const MAX_COMPACT_ARTICLES = 3;

function CategoryLeadCard({ article }: { article: IArticle }) {
  return (
    <article className="group mb-4">
      <Link href={`/article/${article.articleId}`} className="block">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
          <img
            src={article.thumbnail}
            alt={article.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>

        <h3 className="mt-3 line-clamp-2 text-base font-bold leading-snug text-gray-900 transition-colors duration-200 group-hover:text-[#176B45] sm:text-lg">
          {article.title}
        </h3>
      </Link>
    </article>
  );
}

export default function CategoryArticles() {
  const { data, isLoading } = useGetAllPublishedArticles({
    page: 1,
    limit: 60,
  });

  const articles = data?.articles ?? [];

  const groupedArticles = articles.reduce<
    Record<
      string,
      {
        categoryId: string;
        categoryName: string;
        articles: typeof articles;
      }
    >
  >((groups, article) => {
    const categoryId = article.categoryId;

    if (!groups[categoryId]) {
      groups[categoryId] = {
        categoryId,
        categoryName: article.category?.name ?? "অন্যান্য",
        articles: [],
      };
    }

    groups[categoryId].articles.push(article);

    return groups;
  }, {});

  const categories = Object.values(groupedArticles).filter(
    (group) => group.articles.length > 0,
  );

  if (!isLoading && !categories.length) return null;

  return (
    <section className="space-y-10">
      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="space-y-4">
              <div className="h-7 w-1/3 animate-pulse rounded bg-gray-100" />
              <div className="aspect-[16/10] w-full animate-pulse rounded bg-gray-100" />
              <div className="h-5 w-4/5 animate-pulse rounded bg-gray-100" />
              {Array.from({ length: 3 }).map((__, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-16 w-24 shrink-0 animate-pulse rounded bg-gray-100" />
                  <div className="h-4 flex-1 animate-pulse rounded bg-gray-100" />
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : (
        <div className="grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((group) => {
            const leadArticle = group.articles[0];
            const compactArticles = group.articles.slice(
              1,
              1 + MAX_COMPACT_ARTICLES,
            );

            return (
              <div
                key={group.categoryId}
                className="flex h-full min-w-0 flex-col justify-between bg-white p-4"
              >
                <div>
                  {/* Category Header */}
                  <div className="mb-4 flex items-center justify-between border-b-2 border-[#176B45]">
                    <h2 className="relative inline-flex items-center bg-[#176B45] px-4 py-2 text-lg font-bold text-white sm:text-xl">
                      {group.categoryName}
                      <span className="absolute right-0 top-0 h-full w-[8px] translate-x-full bg-[#F5C542]" />
                    </h2>
                  </div>

                  {/* Lead Article */}
                  {leadArticle && <CategoryLeadCard article={leadArticle} />}

                  {/* Compact Articles */}
                  {compactArticles.length > 0 && (
                    <div className="flex flex-col gap-3">
                      {compactArticles.map((article) => (
                        <CompactArticleItem
                          key={article.articleId}
                          article={article}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
