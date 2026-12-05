import type {
  ArticleLanguage,
  ArticleStatus,
  IArticle,
  NewsType,
} from "@/types";
import { ISocialLinksState } from "../article-social-links-section";

export interface ArticleFormProps {
  article?: IArticle;
  mode: "create" | "edit";
}

export interface ArticleFormState {
  categoryId: string;
  title: string;
  subtitle: string;
  excerpt: string;
  content: string;
  language: ArticleLanguage;
  newsType: NewsType;
  priority: number;
  thumbnailCaption: string;
  galleryText: string;
  videoUrl: string;
  source: string;
  reporterName: string;
  editorName: string;
  tags: string[];
  tagInput: string;
  division: string;
  district: string;
  upazila: string;
  address: string;
  isBreaking: boolean;
  isFeatured: boolean;
  status: ArticleStatus;
  relatedArticleIds: string[];
  secondaryCategoryIds: string[];
  socialLinks: ISocialLinksState;
}

export interface CategoryOption {
  categoryId: string;
  name: string;
  isActive: boolean;
}

export interface RelatedArticleOption {
  articleId: string;
  title: string;
  tags?: string[];
  status: string;
  category?: { name?: string | null } | null;
}

export interface DistrictOption {
  id: string;
  name: string;
  nameBn: string;
}

export interface DivisionOption {
  id: string;
  name: string;
  nameBn: string;
  districts: DistrictOption[];
}
