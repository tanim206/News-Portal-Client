import type { ReactNode } from "react";
import GlobalArticleSidebar from "@/layout/global-article-sidebar";

interface ArticleCategoryLayoutProps {
  children: ReactNode;
}

export default function publicArticleCategoryLayout({
  children,
}: ArticleCategoryLayoutProps) {
  return (
    <main className="min-h-screen bg-[#F7F8F7]">
      <div className="mx-auto w-full max-w-7xl">
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-12 lg:gap-8">
          {/* LEFT: CATEGORY PAGE CONTENT */}
          <section className="min-w-0 lg:col-span-8">{children}</section>

          {/* RIGHT: GLOBAL ARTICLE SIDEBAR */}
          <aside className="min-w-0 lg:col-span-4">
            <div className="lg:sticky lg:top-5">
              <GlobalArticleSidebar />
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
