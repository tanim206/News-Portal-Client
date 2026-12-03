import type { Metadata } from "next";
import CategoryPageContent from "@/components/modules/public/category/category-page-content";

interface Props {
  params: Promise<{
    categoryId: string;
  }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categoryId } = await params;

  return {
    title: `${categoryId} | সংবাদচিত্র`,
    description: `${categoryId} বিভাগের সর্বশেষ সংবাদ ও প্রতিবেদন পড়ুন।`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { categoryId } = await params;

  // `key` forces a fresh mount per category so pagination never
  // carries over from the previously visited category page.
  return (
    <CategoryPageContent key={categoryId} categoryId={categoryId} />
  );
}