import AllVideos from "@/components/modules/public/article/all-videos";
import CategoryArticles from "@/components/modules/public/article/category-articles";
import FeaturedArticles from "@/components/modules/public/article/featured-articles";
import HomeCategoryCards from "@/components/modules/public/article/home-category-cards";
import HomeCategoryTabs from "@/components/modules/public/article/home-category-tabs";

export default function HomePage() {
  return (
    <div className="space-y-10 py-2 mx-auto w-full max-w-[1400px]">
      <FeaturedArticles />

      <HomeCategoryTabs />

      <HomeCategoryCards />

      <CategoryArticles />

      <AllVideos />
    </div>
  );
}
