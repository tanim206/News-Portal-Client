import type { ReactNode } from "react";

import GlobalArticleSidebar from "@/layout/global-article-sidebar";
import { RelatedArticlesByCategory } from "@/components/modules/public/article/related-articles-by-category";

interface PublicArticleLayoutProps {
  children: ReactNode;
  params: Promise<{
    articleId: string;
  }>;
}

export default async function PublicArticleLayout({
  children,
  params,
}: PublicArticleLayoutProps) {
  const { articleId } = await params;

  return (
    <main className="min-h-screen bg-[#F7F8F7]">
      <div className="mx-auto w-full max-w-7xl">
        {/* =====================================
            MAIN ARTICLE + SIDEBAR
        ===================================== */}

        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12 lg:gap-8">
          {/* LEFT: SINGLE ARTICLE */}

          <div className="min-w-0 lg:col-span-8">{children}</div>

          {/* RIGHT: GLOBAL ARTICLE SIDEBAR */}

          <aside className="min-w-0 lg:col-span-4">
            <div className="lg:sticky lg:top-5">
              <GlobalArticleSidebar />
            </div>
          </aside>
        </div>

        {/* =====================================
            RELATED ARTICLES BY CATEGORY
        ===================================== */}

        <section className="mt-10 border-t border-gray-200 pt-8 md:mt-12">
          <RelatedArticlesByCategory articleId={articleId} />
        </section>
      </div>
    </main>
  );
}
