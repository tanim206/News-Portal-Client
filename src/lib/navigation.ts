import { formatLocationUrl, getAllDivisions } from "@/lib/locations";

// ============================================
// TYPES
// ============================================

export interface INavLink {
  name: string;
  href: string;
  /** Category slug — used for active-state matching. */
  slug?: string;
  children?: INavLink[];
}

export type NavigationGroup = INavLink;

// ============================================
// URL HELPERS
// ============================================

export function getCategoryUrl(slug: string): string {
  return `/article-category/${encodeURIComponent(slug)}`;
}

export function getDivisionUrl(divisionSlug: string): string {
  return `/division/${encodeURIComponent(divisionSlug)}`;
}

export function getDistrictUrl(divisionSlug: string, districtSlug: string): string {
  return `/division/${encodeURIComponent(divisionSlug)}/${encodeURIComponent(districtSlug)}`;
}

export function getArticleUrl(identifier: string): string {
  return `/article/${encodeURIComponent(identifier)}`;
}

/** True when `pathname` belongs to the given link (handles nested routes). */
export function isNavActive(href: string, pathname: string): boolean {
  if (href === "/") return pathname === "/";
  if (href === "/bangladesh") {
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return pathname === href;
}

// ============================================
// DIVISION SUBMENU (বাংলাদেশ)
// Each division links to its own route and carries its districts
// as a nested flyout, so every item maps to a real
// /bangladesh/<division>/<district> page.
// ============================================

export function getDivisionNavLinks(): INavLink[] {
  return getAllDivisions().map((division) => ({
    name: `${division.nameBn} বিভাগ`,
    href: formatLocationUrl(division.name),
    slug: division.id,
    children: division.districts.map((district) => ({
      name: `${district.nameBn} জেলা`,
      href: formatLocationUrl(division.name, district.name),
      slug: district.id,
    })),
  }));
}

// ============================================
// MAIN NAVIGATION GROUPS
// Every category slug below exists in the Backend
// category seed (prisma/category.seed.ts), so every link
// resolves to a real, renderable category page.
// ============================================

export const NAVIGATION_GROUPS: NavigationGroup[] = [
  {
    name: "বাংলাদেশ",
    href: "/bangladesh",
    children: getDivisionNavLinks(),
  },
  { name: "জাতীয়", slug: "national", href: getCategoryUrl("national") },
  { name: "সারাদেশ", slug: "country", href: getCategoryUrl("country") },
  {
    name: "আন্তর্জাতিক",
    slug: "international",
    href: getCategoryUrl("international"),
  },
  {
    name: "অর্থনীতি",
    slug: "economy",
    href: getCategoryUrl("economy"),
    children: [
      {
        name: "ব্যবসা-বাণিজ্য",
        slug: "business",
        href: getCategoryUrl("business"),
      },
      { name: "চাকরি", slug: "jobs", href: getCategoryUrl("jobs") },
    ],
  },
  { name: "শিক্ষা", slug: "education", href: getCategoryUrl("education") },
  {
    name: "খেলাধুলা",
    slug: "sports",
    href: getCategoryUrl("sports"),
    children: [
      { name: "ক্রিকেট", slug: "cricket", href: getCategoryUrl("cricket") },
      { name: "ফুটবল", slug: "football", href: getCategoryUrl("football") },
    ],
  },
  {
    name: "জীবনযাপন",
    slug: "lifestyle",
    href: getCategoryUrl("lifestyle"),
    children: [
      { name: "স্বাস্থ্য", slug: "health", href: getCategoryUrl("health") },
      { name: "ধর্ম", slug: "religion", href: getCategoryUrl("religion") },
      { name: "পর্যটন", slug: "tourism", href: getCategoryUrl("tourism") },
      { name: "আবহাওয়া", slug: "weather", href: getCategoryUrl("weather") },
    ],
  },
];

// ============================================
// "আরও" DROPDOWN — EVERY REMAINING CATEGORY
// ============================================

export const MORE_CATEGORIES: INavLink[] = [
  { name: "প্রচ্ছদ", slug: "top-news", href: "/" },
  { name: "রাজনীতি", slug: "politics", href: getCategoryUrl("politics") },
  { name: "প্রযুক্তি", slug: "technology", href: getCategoryUrl("technology") },
  { name: "বিজ্ঞান", slug: "science", href: getCategoryUrl("science") },
  {
    name: "বিনোদন",
    slug: "entertainment",
    href: getCategoryUrl("entertainment"),
  },
  { name: "সংস্কৃতি", slug: "culture", href: getCategoryUrl("culture") },
  { name: "মতামত", slug: "opinion", href: getCategoryUrl("opinion") },
  {
    name: "সম্পাদকীয়",
    slug: "editorial",
    href: getCategoryUrl("editorial"),
  },
  { name: "সাক্ষাৎকার", slug: "interview", href: getCategoryUrl("interview") },
  {
    name: "বিশেষ প্রতিবেদন",
    slug: "special-report",
    href: getCategoryUrl("special-report"),
  },
  { name: "ফিচার", slug: "feature", href: getCategoryUrl("feature") },
  {
    name: "ফটো গ্যালারি",
    slug: "photo-gallery",
    href: getCategoryUrl("photo-gallery"),
  },
  { name: "ভিডিও", slug: "video", href: getCategoryUrl("video") },
  { name: "অপরাধ", slug: "crime", href: getCategoryUrl("crime") },
  {
    name: "আইন ও বিচার",
    slug: "law-and-justice",
    href: getCategoryUrl("law-and-justice"),
  },
  { name: "দুর্ঘটনা", slug: "accidents", href: getCategoryUrl("accidents") },
  {
    name: "পরিবেশ",
    slug: "environment",
    href: getCategoryUrl("environment"),
  },
  { name: "কৃষি", slug: "agriculture", href: getCategoryUrl("agriculture") },
  {
    name: "নারী ও শিশু",
    slug: "women-and-children",
    href: getCategoryUrl("women-and-children"),
  },
  {
    name: "ভোক্তা অধিকার",
    slug: "consumer-rights",
    href: getCategoryUrl("consumer-rights"),
  },
  { name: "প্রবাস", slug: "expatriates", href: getCategoryUrl("expatriates") },
];

// ============================================
// EVERY CATEGORY SLUG KNOWN TO THE PORTAL
// (main groups + আরও) — used by the footer.
// ============================================

export function getAllCategoryLinks(): INavLink[] {
  const seen = new Set<string>();
  const links: INavLink[] = [];

  const collect = (items: INavLink[]) => {
    for (const item of items) {
      if (item.slug && item.slug !== "top-news" && !seen.has(item.slug)) {
        seen.add(item.slug);
        links.push(item);
      }

      if (item.children?.length) collect(item.children);
    }
  };

  collect(NAVIGATION_GROUPS);
  collect(MORE_CATEGORIES);

  return links;
}

// ============================================
// QUICK LINKS (TOP BAR + MOBILE DRAWER)
// ============================================

export const QUICK_LINKS = [
  { name: "সর্বশেষ", href: "/latest" },
  { name: "জনপ্রিয়", href: "/popular" },
  { name: "খুঁজুন", href: "/search" },
];
