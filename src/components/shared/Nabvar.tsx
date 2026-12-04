"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Search,
  Home,
  ChevronDown,
  ChevronRight,
  Newspaper,
  Radio,
  CalendarDays,
} from "lucide-react";

import { useGetBreakingNews } from "@/hooks/article.hook";
import {
  Category,
  MORE_CATEGORIES,
  NAVIGATION_GROUPS,
  NavigationGroup,
  QUICK_LINKS,
  SOCIAL_LINKS,
} from "@/data/navItem";
import Image from "next/image";

// ============================================
// URL HELPERS
// ============================================

const DIVISION_SLUGS = [
  "dhaka",
  "chattogram",
  "rajshahi",
  "khulna",
  "barishal",
  "sylhet",
  "rangpur",
  "mymensingh",
];

const SYLHET_DISTRICT_SLUGS = [
  "sylhet",
  "moulvibazar",
  "habiganj",
  "sunamganj",
];

const getCategoryUrl = (slug: string) =>
  `/article-category/${encodeURIComponent(slug)}`;

const getDivisionUrl = (divisionSlug: string) =>
  `/division/${encodeURIComponent(divisionSlug)}`;

const getDistrictUrl = (divisionSlug: string, districtSlug: string) =>
  `/division/${encodeURIComponent(divisionSlug)}/${encodeURIComponent(districtSlug)}`;

function getNavLinkHref(category: Category, parentSlug?: string): string {
  const slug = category.slug ?? "";

  // যদি প্যারেন্ট "sylhet-division" বা "sylhet" হয় এবং স্লাগটি সিলেটের জেলার মধ্যে পড়ে
  if (
    (parentSlug === "sylhet-division" || parentSlug === "sylhet") &&
    SYLHET_DISTRICT_SLUGS.includes(slug)
  ) {
    return getDistrictUrl("sylhet", slug);
  }

  // যদি এটি বাংলাদেশের ৮টি বিভাগের একটি হয়
  if (DIVISION_SLUGS.includes(slug)) {
    return getDivisionUrl(slug);
  }

  return getCategoryUrl(slug);
}

// ============================================
// BANGLA DATE & TIME
// ============================================

function getBanglaDate() {
  return new Intl.DateTimeFormat("bn-BD", {
    timeZone: "Asia/Dhaka",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date());
}

// ============================================
// BANGLA LIVE TIME
// ============================================

function getBanglaTime() {
  const parts = new Intl.DateTimeFormat("bn-BD", {
    timeZone: "Asia/Dhaka",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).formatToParts(new Date());

  return parts
    .map((part) => {
      if (part.type === "dayPeriod") {
        return part.value.toLowerCase().includes("pm") ||
          part.value.includes("অপরাহ্ণ")
          ? "পিএম"
          : "এএম";
      }

      return part.value;
    })
    .join("");
}

// ============================================
// CHECK CATEGORY ACTIVE
// ============================================

function isCategoryTreeActive(
  category: Category,
  pathname: string,
  parentSlug?: string,
): boolean {
  const targetUrl = getNavLinkHref(category, parentSlug);

  if (pathname === targetUrl) {
    return true;
  }

  if (
    category.slug &&
    DIVISION_SLUGS.includes(category.slug) &&
    pathname.startsWith(`/division/${encodeURIComponent(category.slug)}/`)
  ) {
    return true;
  }

  return (
    category.children?.some((child) =>
      isCategoryTreeActive(child, pathname, category.slug),
    ) ?? false
  );
}

// ============================================
// DESKTOP NESTED DROPDOWN
// ============================================

function DesktopCategoryItems({
  categories,
  pathname,
  parentSlug,
}: {
  categories: Category[];
  pathname: string;
  parentSlug?: string;
}) {
  return (
    <>
      {categories.map((category) => {
        const hasChildren = Boolean(category.children?.length);
        const active = isCategoryTreeActive(category, pathname, parentSlug);

        return (
          <div key={category.slug} className="group/sub relative">
            <div className="flex items-center justify-between">
              <Link
                href={getNavLinkHref(category, parentSlug)}
                className={`flex min-h-10 flex-1 items-center justify-between gap-3 px-4 text-sm transition hover:bg-[#F0F6F1] hover:text-[#176B45] ${
                  active ? "bg-[#F0F6F1] font-bold text-[#176B45]" : ""
                }`}
              >
                {category.name}

                {hasChildren && <ChevronRight size={14} className="shrink-0" />}
              </Link>
            </div>

            {/* Nested dropdown */}
            {hasChildren && (
              <div className="invisible absolute left-full top-0 z-[90] min-w-[210px] translate-x-2 border-l-[3px] border-[#F5C542] bg-white py-2 text-[#26352D] opacity-0 shadow-xl transition-all duration-200 group-hover/sub:visible group-hover/sub:translate-x-0 group-hover/sub:opacity-100 group-focus-within/sub:visible group-focus-within/sub:translate-x-0 group-focus-within/sub:opacity-100">
                <DesktopCategoryItems
                  categories={category.children!}
                  pathname={pathname}
                  parentSlug={category.slug}
                />
              </div>
            )}
          </div>
        );
      })}
    </>
  );
}

// ============================================
// MAIN NAVBAR
// ============================================

export default function NewsNavbar() {
  const pathname = usePathname();

  const { data: breakingArticles = [], isLoading } = useGetBreakingNews(10);

  const [today, setToday] = useState("");
  const [currentTime, setCurrentTime] = useState("");

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [openMobileCategory, setOpenMobileCategory] = useState<string | null>(
    null,
  );

  // ============================================
  // EFFECTS
  // ============================================

  // DATE & LIVE TIME UPDATE
  useEffect(() => {
    const updateDateTime = () => {
      setToday(getBanglaDate());
      setCurrentTime(getBanglaTime());
    };

    updateDateTime();

    // প্রতি ১ সেকেন্ডে সময় আপডেট হবে
    const interval = window.setInterval(updateDateTime, 1000);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMoreOpen(false);
    setOpenMobileCategory(null);
  }, [pathname]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [mobileMenuOpen]);

  // ============================================
  // HELPERS
  // ============================================

  const isGroupActive = (group: NavigationGroup) =>
    isCategoryTreeActive(group, pathname);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setOpenMobileCategory(null);
  };

  const toggleMobileCategory = (key: string) => {
    setOpenMobileCategory((previous) => (previous === key ? null : key));
  };

  // ============================================
  // MOBILE CATEGORY RENDERER
  // ============================================

  const renderMobileCategories = (
    categories: Category[],
    parentKey = "",
    level = 0,
    parentSlug?: string,
  ) => {
    return categories.map((category) => {
      const key = parentKey ? `${parentKey}/${category.slug}` : category.slug;

      const hasChildren = Boolean(category.children?.length);
      const expanded = openMobileCategory === key;
      const linkHref = getNavLinkHref(category, parentSlug);

      return (
        <div key={key} className="border-b border-gray-100">
          <div className="flex min-h-11 items-center">
            <Link
              href={linkHref}
              onClick={closeMobileMenu}
              style={{ paddingLeft: `${16 + level * 18}px` }}
              className={`flex-1 py-3 text-sm text-[#34443A] ${
                isCategoryTreeActive(category, pathname, parentSlug)
                  ? "font-bold text-[#176B45]"
                  : "font-medium"
              }`}
            >
              {category.name}
            </Link>

            {hasChildren && (
              <button
                type="button"
                aria-label={`${category.name} subcategories`}
                aria-expanded={expanded}
                onClick={() => toggleMobileCategory(key)}
                className="flex h-11 w-12 shrink-0 items-center justify-center text-[#176B45]"
              >
                <ChevronDown
                  size={18}
                  className={`transition-transform ${
                    expanded ? "rotate-180" : ""
                  }`}
                />
              </button>
            )}
          </div>

          {hasChildren && expanded && (
            <div className="border-t border-gray-100 bg-[#F5F8F5] py-1">
              {renderMobileCategories(
                category.children!,
                key,
                level + 1,
                category.slug,
              )}
            </div>
          )}
        </div>
      );
    });
  };

  // ============================================
  // RENDER
  // ============================================

  return (
    <>
      {/* ========================================
          TOP BAR
      ======================================== */}

      <div className="hidden bg-[#104B34] text-white lg:block">
        <div className="mx-auto flex h-9 max-w-[1320px] items-center justify-between px-5">
          {/* DATE + LIVE TIME */}
          <div className="flex items-center gap-2.5 text-sm font-medium">
            <CalendarDays size={14} className="shrink-0 text-[#F5C542]" />
            <p>{today || "আজকের তারিখ"}</p>

            <span className="h-3 w-px bg-white/30" aria-hidden="true" />

            <p
              className="min-w-[105px] tabular-nums tracking-wide"
              aria-label="বর্তমান সময়"
              aria-live="off"
            >
              {currentTime || "সময় দেখানো হচ্ছে"}
            </p>
          </div>

          {/* QUICK LINKS + SOCIAL */}
          <div className="flex items-center gap-6">
            <div className="flex gap-5">
              {QUICK_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm transition hover:text-[#F5C542]"
                >
                  {item.name}
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="flex size-7 items-center justify-center rounded bg-white/10 transition hover:bg-[#F5C542] hover:text-[#104B34]"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ========================================
          BRAND HEADER
      ======================================== */}

      <div className="border-b border-gray-100 bg-white text-[#26352D]">
        <div className="mx-auto flex min-h-[95px] max-w-[1320px] items-center justify-between gap-4 px-4 py-4 md:px-5">
          <Link
            href="/"
            className="flex shrink-0 items-center"
            aria-label="সকলবার্তা হোম"
          >
            <Image
              src="/images/logo.png"
              alt="সকলবার্তা - প্রতিদিনের সব খবর এখানেই"
              width={340}
              height={100}
              priority
              className="h-auto w-[220px] object-contain md:w-[280px]"
            />
          </Link>

          {/* ADVERTISEMENT */}
          <div className="hidden h-[76px] w-full max-w-[560px] items-center justify-center gap-5 bg-[#176B45] px-5 text-white md:flex">
            <div className="text-center">
              <p className="text-lg font-bold">বিজ্ঞাপন দিতে যোগাযোগ করুন</p>

              <p className="mt-1 text-xs text-white/80">
                আপনার প্রতিষ্ঠানের প্রচারে আমাদের সাথে থাকুন
              </p>
            </div>

            <Link
              href="/advertise"
              className="shrink-0 rounded bg-white px-5 py-2.5 text-xs font-bold text-[#176B45] hover:bg-[#F5C542]"
            >
              বিজ্ঞাপন দিন
            </Link>
          </div>

          {/* MOBILE ACTIONS */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/search"
              aria-label="Search"
              className="flex size-10 items-center justify-center rounded-md text-[#176B45] hover:bg-[#F0F6F1]"
            >
              <Search size={21} />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              className="flex size-10 items-center justify-center rounded-md bg-[#176B45] text-white"
            >
              <Menu size={23} />
            </button>
          </div>
        </div>
      </div>

      {/* ========================================
          DESKTOP NAVIGATION (STICKY)
      ======================================== */}

      <nav
        aria-label="Main navigation"
        className="sticky top-0 z-50 hidden bg-[#176B45] text-white shadow-md lg:block"
      >
        <div className="mx-auto flex min-h-[50px] max-w-[1320px] items-stretch px-5">
          {/* HOME */}
          <Link
            href="/"
            aria-label="Home"
            className={`flex w-12 shrink-0 items-center justify-center ${
              pathname === "/"
                ? "bg-[#F5C542] text-[#104B34]"
                : "bg-[#104B34] hover:bg-[#F5C542] hover:text-[#104B34]"
            }`}
          >
            <Home size={19} />
          </Link>

          {/* CATEGORY GROUPS */}
          <div className="flex min-w-0 flex-1 items-stretch">
            {NAVIGATION_GROUPS.map((group) => {
              const hasChildren = Boolean(group.children?.length);

              return (
                <div
                  key={group.slug}
                  className="group relative flex shrink-0 items-stretch"
                >
                  <Link
                    href={getCategoryUrl(group.slug)}
                    className={`flex items-center gap-1 px-3 text-sm font-semibold transition xl:px-4 ${
                      isGroupActive(group)
                        ? "bg-[#104B34] text-[#F5C542]"
                        : "hover:bg-[#104B34] hover:text-[#F5C542]"
                    }`}
                  >
                    {group.name}

                    {hasChildren && (
                      <ChevronDown
                        size={14}
                        className="transition group-hover:rotate-180"
                      />
                    )}
                  </Link>

                  {/* DROPDOWN - ONLY WHEN CHILDREN EXIST */}
                  {hasChildren && (
                    <div className="invisible absolute left-0 top-full z-[80] min-w-[220px] translate-y-2 border-t-[3px] border-[#F5C542] bg-white py-2 text-[#26352D] opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                      <DesktopCategoryItems
                        categories={group.children!}
                        pathname={pathname}
                        parentSlug={group.slug}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* MORE */}
          <div className="group relative flex shrink-0 items-stretch">
            <button
              type="button"
              onClick={() => setMoreOpen(!moreOpen)}
              aria-expanded={moreOpen}
              className="flex items-center gap-2 px-4 text-sm font-bold hover:bg-[#104B34] hover:text-[#F5C542]"
            >
              আরও
              <ChevronDown size={15} className={moreOpen ? "rotate-180" : ""} />
            </button>

            <div
              className={`invisible absolute right-0 top-full z-[80] w-[min(90vw,500px)] translate-y-2 border-t-[3px] border-[#F5C542] bg-white p-4 text-[#26352D] opacity-0 shadow-xl transition-all ${
                moreOpen
                  ? "visible translate-y-0 opacity-100"
                  : "group-hover:visible group-hover:translate-y-0 group-hover:opacity-100"
              }`}
            >
              <h3 className="mb-3 border-b pb-3 font-bold text-[#176B45]">
                অন্যান্য বিভাগ
              </h3>

              <div className="grid grid-cols-2 gap-x-3">
                {MORE_CATEGORIES.map((category) => (
                  <Link
                    key={category.slug}
                    href={getCategoryUrl(category.slug)}
                    onClick={() => setMoreOpen(false)}
                    className="flex min-h-10 items-center justify-between border-b border-gray-100 px-2 text-sm hover:bg-[#F0F6F1] hover:text-[#176B45]"
                  >
                    {category.name}
                    <ChevronRight size={13} />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* SEARCH */}
          <Link
            href="/search"
            aria-label="Search"
            className="flex w-12 shrink-0 items-center justify-center hover:bg-[#104B34] hover:text-[#F5C542]"
          >
            <Search size={19} />
          </Link>
        </div>
      </nav>

      {/* ========================================
          MOBILE CATEGORY BAR (STICKY)
      ======================================== */}

      <div className="sticky top-0 z-50 border-b border-gray-200 bg-white shadow-sm lg:hidden">
        <div className="flex items-center overflow-x-auto whitespace-nowrap">
          {NAVIGATION_GROUPS.map((group) => (
            <Link
              key={group.slug}
              href={getCategoryUrl(group.slug)}
              className={`shrink-0 border-r border-gray-100 px-4 py-3 text-sm font-semibold ${
                isGroupActive(group)
                  ? "bg-[#F0F6F1] text-[#176B45]"
                  : "text-[#34443A]"
              }`}
            >
              {group.name}
            </Link>
          ))}

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="shrink-0 px-4 py-3 text-sm font-bold text-[#176B45]"
          >
            আরও
          </button>
        </div>
      </div>

      {/* ========================================
          BREAKING NEWS
      ======================================== */}

      {!isLoading && breakingArticles.length > 0 && (
        <main className="bg-white flex ">
          <div className="mx-auto flex max-w-7xl items-stretch overflow-hidden">
            <div className="flex shrink-0 items-center gap-2 bg-[#F5C542] px-3 py-3 text-xs font-bold text-[#26352D] md:px-5 md:text-sm">
              ব্রেকিং নিউজ
            </div>

            <div className="group min-w-0 flex-1 overflow-hidden">
              <div className="breaking-news-track flex w-max items-center gap-8 whitespace-nowrap px-5 py-3">
                {[...breakingArticles, ...breakingArticles].map(
                  (article, index) => (
                    <Link
                      key={`${article.articleId}-${index}`}
                      href={`/article/${article.articleId}`}
                      className="text-xs font-semibold text-[#34443A] hover:text-[#176B45] md:text-sm"
                    >
                      <span className="mr-2 text-[#176B45]">◆</span>
                      {article.title}
                    </Link>
                  ),
                )}
              </div>
            </div>
          </div>
        </main>
      )}

      {/* ========================================
          MOBILE BACKDROP
      ======================================== */}

      {mobileMenuOpen && (
        <button
          type="button"
          aria-label="Close navigation"
          onClick={closeMobileMenu}
          className="fixed inset-0 z-[90] bg-black/50 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* ========================================
          MOBILE DRAWER
      ======================================== */}

      <aside
        aria-label="Mobile navigation"
        aria-hidden={!mobileMenuOpen}
        className={`fixed inset-y-0 left-0 z-[100] flex w-[310px] max-w-[88vw] flex-col bg-white shadow-2xl transition-transform duration-300 lg:hidden ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* DRAWER HEADER */}
        <div className="flex h-[60px] shrink-0 items-center justify-between bg-[#104B34] px-4 text-white">
          <Link
            href="/"
            onClick={closeMobileMenu}
            className="flex items-center gap-2 text-lg font-bold"
          >
            <Newspaper size={22} />
            সংবা
            দচিত্র
          </Link>

          <button
            type="button"
            onClick={closeMobileMenu}
            aria-label="Close menu"
            className="flex size-9 items-center justify-center rounded bg-white/10"
          >
            <X size={20} />
          </button>
        </div>

        {/* DATE + TIME */}
        <div className="flex items-center justify-between gap-3 border-b bg-[#F5F8F5] px-4 py-3">
          <p className="text-xs font-semibold text-[#176B45]">
            {today || "আজকের তারিখ"}
          </p>

          <p className="shrink-0 text-xs font-bold tabular-nums text-[#104B34]">
            {currentTime}
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="grid shrink-0 grid-cols-3 border-b">
          {QUICK_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMobileMenu}
              className="border-r px-1 py-3 text-center text-xs font-semibold text-[#176B45] last:border-0"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* MOBILE CATEGORIES */}
        <div className="flex-1 overflow-y-auto">
          <Link
            href="/"
            onClick={closeMobileMenu}
            className="flex min-h-12 items-center gap-3 border-b px-4 text-sm font-bold text-[#176B45]"
          >
            <Home size={17} />
            হোম
          </Link>

          {/* MAIN CATEGORY TREE */}
          {renderMobileCategories(NAVIGATION_GROUPS)}

          {/* MORE CATEGORIES */}
          <div className="border-b">
            <button
              type="button"
              onClick={() => toggleMobileCategory("more")}
              aria-expanded={openMobileCategory === "more"}
              className="flex min-h-12 w-full items-center justify-between px-4 text-sm font-bold text-[#176B45]"
            >
              আরও বিভাগ
              <ChevronDown
                size={19}
                className={openMobileCategory === "more" ? "rotate-180" : ""}
              />
            </button>

            {openMobileCategory === "more" && (
              <div className="border-t bg-[#F5F8F5] py-1">
                {MORE_CATEGORIES.map((category) => (
                  <Link
                    key={category.slug}
                    href={getCategoryUrl(category.slug)}
                    onClick={closeMobileMenu}
                    className="flex min-h-10 items-center px-8 text-sm text-[#536158] hover:text-[#176B45]"
                  >
                    <span className="mr-2 size-1.5 rounded-full bg-[#F5C542]" />
                    {category.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* DRAWER FOOTER */}
        <div className="shrink-0 border-t p-4">
          <p className="mb-3 text-xs font-semibold text-gray-500">
            সামাজিক যোগাযোগমাধ্যম
          </p>

          <div className="flex gap-2">
            {SOCIAL_LINKS.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="flex size-9 items-center justify-center rounded-md bg-[#F0F6F1] text-[#176B45] hover:bg-[#176B45] hover:text-white"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
