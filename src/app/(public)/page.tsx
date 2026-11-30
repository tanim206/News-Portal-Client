import FeaturedArticles from "@/components/modules/public/article/featured-articles";
import CategoryArticles from "@/components/modules/public/article/category-articles";

export default function HomePage() {
  return (
    <div className="space-y-10 py-2">
      {/* Featured News */}
      <FeaturedArticles />

      {/* Category Wise News */}
      <CategoryArticles />
    </div>
  );
}
