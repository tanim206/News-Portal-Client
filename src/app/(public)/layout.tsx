
import NewsNavbar from "@/components/shared/Nabvar";
import SiteFooter from "@/components/shared/footer";
import GlobalArticleSidebar from "@/layout/global-article-sidebar";
import type { ReactNode } from "react";

interface PublicLayoutProps {
  children: ReactNode;
}

export default function PublicLayout({ children }: PublicLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* তোমার Existing Navbar এখানে থাকবে */}
      <NewsNavbar />

      <div className="mx-auto w-full max-w-[1400px] flex-1 px-4">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 py-6 lg:flex-row lg:items-start">
          {/* Main Page Content (~70-75%) */}
          <main className="min-w-0 flex-1">{children}</main>

          {/* Global Right Sidebar (~25-30%) — সর্বশেষ / জনপ্রিয় */}
          <GlobalArticleSidebar />
        </div>
      </div>

      {/* Brand + category links + contact / copyright */}
      <SiteFooter />
    </div>
  );
}
