import type { ComponentType } from "react";
import { LuFacebook, LuInstagram, LuLinkedin, LuYoutube } from "react-icons/lu";

// ============================================
// TYPES
// ============================================

export type Category = {
  name: string;
  slug: string;
  children?: Category[];
};

export type NavigationGroup = Category;

export type SocialLink = {
  name: string;
  href: string;
  Icon: ComponentType<{ size?: number }>;
};

// ============================================
// NAVIGATION CATEGORIES
// ============================================

export const NAVIGATION_GROUPS: NavigationGroup[] = [
  {
    name: "বাংলাদেশ",
    slug: "bangladesh",
    children: [
      { name: "জাতীয়", slug: "national" },
      { name: "রাজনীতি", slug: "politics" },
    ],
  },
  {
    name: "সারাদেশ",
    slug: "country",
    children: [
      { name: "ঢাকা", slug: "country?division=dhaka" },
      { name: "চট্টগ্রাম", slug: "country?division=chattogram" },
      { name: "রাজশাহী", slug: "country?division=rajshahi" },
      { name: "খুলনা", slug: "country?division=khulna" },
      { name: "বরিশাল", slug: "country?division=barishal" },
      { name: "সিলেট", slug: "country?division=sylhet" },
      { name: "রংপুর", slug: "country?division=rangpur" },
      { name: "ময়মনসিংহ", slug: "country?division=mymensingh" },
    ],
  },
  {
    name: "সিলেট বিভাগ",
    slug: "sylhet-division",
    children: [
      { name: "সিলেট", slug: "sylhet-division?district=sylhet" },
      { name: "মৌলভীবাজার", slug: "sylhet-division?district=moulvibazar" },
      { name: "হবিগঞ্জ", slug: "sylhet-division?district=habiganj" },
      { name: "সুনামগঞ্জ", slug: "sylhet-division?district=sunamganj" },
    ],
  },
  {
    name: "আন্তর্জাতিক",
    slug: "international",
  },
  {
    name: "অর্থনীতি",
    slug: "economy",
  },
  {
    name: "শিক্ষা",
    slug: "education",
    children: [
      { name: "স্কুল ও কলেজ", slug: "school-and-college" },
      { name: "বিশ্ববিদ্যালয়", slug: "university" },
      { name: "গবেষণা", slug: "research" },
    ],
  },
  {
    name: "তথ্য প্রযুক্তি",
    slug: "information-technology",
  },
  {
    name: "খেলাধুলা",
    slug: "sports",
    children: [
      { name: "ক্রিকেট", slug: "cricket" },
      { name: "ফুটবল", slug: "football" },
      { name: "অন্যান্য খেলা", slug: "other-sports" },
    ],
  },
  {
    name: "জীবনযাপন",
    slug: "lifestyle",
    children: [
      { name: "স্বাস্থ্য", slug: "health" },
      { name: "ধর্ম", slug: "religion" },
      { name: "পর্যটন", slug: "tourism" },
      { name: "আবহাওয়া", slug: "weather" },
    ],
  },
];

// ============================================
// MORE CATEGORIES
// ============================================

export const MORE_CATEGORIES: Category[] = [
  { name: "প্রচ্ছদ", slug: "top-news" },
  { name: "বিনোদন", slug: "entertainment" },
  { name: "সংস্কৃতি", slug: "culture" },
  { name: "মতামত", slug: "opinion" },
  { name: "সম্পাদকীয়", slug: "editorial" },
  { name: "সাক্ষাৎকার", slug: "interview" },
  { name: "বিশেষ প্রতিবেদন", slug: "special-report" },
  { name: "ফিচার", slug: "feature" },
  { name: "ফটো গ্যালারি", slug: "photo-gallery" },
  { name: "ভিডিও", slug: "video" },
];

// ============================================
// QUICK LINKS
// ============================================

export const QUICK_LINKS = [
  { name: "সর্বশেষ", href: "/latest" },
  { name: "জনপ্রিয়", href: "/popular" },
  { name: "আর্কাইভ", href: "/archive" },
];

// ============================================
// SOCIAL LINKS
// ============================================

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "Facebook",
    href: "https://facebook.com",
    Icon: LuFacebook,
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    Icon: LuInstagram,
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    Icon: LuYoutube,
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    Icon: LuLinkedin,
  },
];
