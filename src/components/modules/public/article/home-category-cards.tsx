"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { useGetAllPublishedArticles } from "@/hooks/article.hook";
import { useGetPublicCategories } from "@/hooks/category.hook";
import { resolveCategory } from "@/lib/category";
import type { IArticle, ICategory } from "@/types";

import ArticleThumbnail from "./article-thumbnail";

const CARD_ARTICLE_LIMIT = 5;

const CARD_SKELETON_KEYS = ["card-1", "card-2", "card-3"];
const CARD_ROW_SKELETON_KEYS = ["row-1", "row-2", "row-3"];

const TARGET_CATEGORIES = [
  { slug: "international", name: "আন্তর্জাতিক" },
  { slug: "economy", name: "অর্থনীতি" },
  { slug: "sports", name: "খেলাধুলা" },
] as const;

interface CategoryCardData {
  category: ICategory;
  articles: IArticle[];
}

function CategoryCard({ category, articles }: CategoryCardData) {
  const leadArticle = articles[0];
  const otherArticles = articles.slice(1, CARD_ARTICLE_LIMIT);

  if (!leadArticle) return null;

  return (
    <section className="flex h-full min-w-0 flex-col border border-gray-200 bg-white">
      {/* Category Header Bar */}
      <header className="flex items-center justify-between gap-3 bg-[#176B45] px-4 py-2.5 text-white">
        <h2 className="min-w-0 truncate text-base font-bold sm:text-lg">
          {category.name}
        </h2>

        <Link
          href={`/article-category/${encodeURIComponent(category.slug)}`}
          className="flex shrink-0 items-center gap-0.5 text-xs font-bold text-[#F5C542] transition-colors hover:text-white"
        >
          সব খবর
          <ChevronRight size={14} />
        </Link>
      </header>

      <div className="flex flex-1 flex-col p-4">
        {/* Lead Article */}
        <article className="group">
          <Link href={`/article/${leadArticle.articleId}`} className="block">
            <ArticleThumbnail
              src={leadArticle.thumbnail}
              alt={leadArticle.title}
              className="aspect-[16/10]  w-full"
              imageClassName="transition-transform duration-500 group-hover:scale-105"
            />

            <h3 className="mt-3 line-clamp-2 text-base font-bold leading-snug text-[#172D24] transition-colors duration-200 group-hover:text-[#176B45]">
              {leadArticle.title}
            </h3>
          </Link>
        </article>

        {/* Other Articles */}
        {otherArticles.length > 0 && (
          <ul className="mt-4 list-disc space-y-2.5 border-t border-gray-200 pt-3.5 pl-5 marker:text-[#176B45]">
            {otherArticles.map((article) => (
              <li key={article.articleId} className="pl-1">
                <Link
                  href={`/article/${article.articleId}`}
                  className="line-clamp-2 text-sm font-medium leading-6 text-[#26352D] transition-colors duration-200 hover:text-[#176B45]"
                >
                  {article.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function CardsSkeleton() {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {CARD_SKELETON_KEYS.map((key) => (
        <div
          key={key}
          className="flex h-full flex-col border border-gray-200 bg-white"
        >
          <div className="h-11 animate-pulse bg-gray-200" />

          <div className="flex flex-1 flex-col p-4">
            <div className="aspect-[16/10] w-full animate-pulse rounded-sm bg-gray-100" />
            <div className="mt-3 h-5 w-4/5 animate-pulse rounded bg-gray-100" />
            <div className="mt-2 h-5 w-3/5 animate-pulse rounded bg-gray-100" />

            <div className="mt-4 space-y-2.5 border-t border-gray-200 pt-3.5">
              {CARD_ROW_SKELETON_KEYS.map((rowKey) => (
                <div
                  key={rowKey}
                  className="h-4 w-full animate-pulse rounded bg-gray-100"
                />
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function useCategoryArticles(category?: ICategory) {
  return useGetAllPublishedArticles(
    {
      page: 1,
      limit: CARD_ARTICLE_LIMIT,
      categoryId: category?.categoryId,
    },
    Boolean(category?.categoryId),
  );
}

export default function HomeCategoryCards() {
  const { data: categories = [], isLoading: isCategoriesLoading } =
    useGetPublicCategories();

  const internationalCategory = resolveCategory(
    categories,
    TARGET_CATEGORIES[0].slug,
    TARGET_CATEGORIES[0].name,
  );
  const economyCategory = resolveCategory(
    categories,
    TARGET_CATEGORIES[1].slug,
    TARGET_CATEGORIES[1].name,
  );
  const sportsCategory = resolveCategory(
    categories,
    TARGET_CATEGORIES[2].slug,
    TARGET_CATEGORIES[2].name,
  );

  const internationalQuery = useCategoryArticles(internationalCategory);
  const economyQuery = useCategoryArticles(economyCategory);
  const sportsQuery = useCategoryArticles(sportsCategory);

  const cards: CategoryCardData[] = [
    {
      category: internationalCategory,
      articles: internationalQuery.data?.articles ?? [],
    },
    {
      category: economyCategory,
      articles: economyQuery.data?.articles ?? [],
    },
    {
      category: sportsCategory,
      articles: sportsQuery.data?.articles ?? [],
    },
  ].filter(
    (card): card is CategoryCardData =>
      Boolean(card.category) && card.articles.length > 0,
  );

  const isLoading =
    isCategoriesLoading ||
    (Boolean(internationalCategory) && internationalQuery.isLoading) ||
    (Boolean(economyCategory) && economyQuery.isLoading) ||
    (Boolean(sportsCategory) && sportsQuery.isLoading);

  if (isLoading) {
    return <CardsSkeleton />;
  }

  if (cards.length === 0) return null;

  return (
    <section
      aria-label="বিভাগভিত্তিক সংবাদ"
      className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
    >
      {cards.map((card) => (
        <CategoryCard
          key={card.category.categoryId}
          category={card.category}
          articles={card.articles}
        />
      ))}
    </section>
  );
}
