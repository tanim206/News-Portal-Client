import { ISocialLinksState } from "../article-social-links-section";
import type { ArticleFormState } from "./article-form.types";
import type { ArticleStatus, NewsType } from "@/types";

export const emptySocialLinks: ISocialLinksState = {
  facebook: "",
  youtube: "",
  twitter: "",
  instagram: "",
};

export const createInitialState = (): ArticleFormState => ({
  categoryId: "",
  title: "",
  subtitle: "",
  excerpt: "",
  content: "",
  language: "bn",
  newsType: "REGULAR",
  priority: 0,
  thumbnailCaption: "",
  galleryText: "",
  videoUrl: "",
  source: "",
  reporterName: "",
  editorName: "",
  tags: [],
  tagInput: "",
  division: "",
  district: "",
  upazila: "",
  address: "",
  isBreaking: false,
  isFeatured: false,
  status: "DRAFT",
  relatedArticleIds: [],
  secondaryCategoryIds: [],
  socialLinks: { ...emptySocialLinks },
});

export const newsTypeOptions: NewsType[] = [
  "REGULAR",
  "BREAKING",
  "FEATURE",
  "ANALYSIS",
  "INTERVIEW",
  "REPORT",
  "PHOTO",
  "VIDEO",
];

export const statusOptions: ArticleStatus[] = [
  "DRAFT",
  "PENDING",
  "PUBLISHED",
  "ARCHIVED",
];

export const prettyLabel = (value: string) =>
  value
    .split("_")
    .map((part) => part.charAt(0) + part.slice(1).toLowerCase())
    .join(" ");

export const stripHtml = (html: string) =>
  html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const inputClass =
  "h-11 w-full rounded-xl border border-gray-200 bg-white px-3.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-[#176B45] focus:ring-4 focus:ring-[#176B45]/10 disabled:cursor-not-allowed disabled:opacity-60";

export const textareaClass =
  "w-full rounded-xl border border-gray-200 bg-white p-3.5 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 hover:border-gray-300 focus:border-[#176B45] focus:ring-4 focus:ring-[#176B45]/10";

export const labelClass = "mb-2 block text-[13px] font-semibold text-gray-700";
