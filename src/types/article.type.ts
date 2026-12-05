export type ArticleStatus = "DRAFT" | "PENDING" | "PUBLISHED" | "ARCHIVED";

export type NewsType =
  | "REGULAR"
  | "BREAKING"
  | "FEATURE"
  | "ANALYSIS"
  | "INTERVIEW"
  | "REPORT"
  | "PHOTO"
  | "VIDEO";

export type ArticleLanguage = "bn" | "en";

export interface ISocialLinks {
  facebook?: string;
  youtube?: string;
  twitter?: string;
  instagram?: string;
}

export interface IArticleCategory {
  categoryId: string;
  name: string;
  slug: string;
}

export interface IArticleAuthor {
  userId: string;
  fullName: string;
}

export interface IRelatedArticle {
  articleId: string;
  title: string;
  thumbnail: string;
  status: ArticleStatus;
}

export interface IArticle {
  articleId: string;
  title: string;
  subtitle?: string | null;
  excerpt: string;
  content: string;
  language: ArticleLanguage;
  newsType: NewsType;
  priority: number;
  breakingOrder: number;
  thumbnail: string;
  thumbnailPublicId?: string | null;
  thumbnailCaption?: string | null;
  videoUrl?: string | null;
  source?: string | null;
  reporterName?: string | null;
  editorName?: string | null;
  tags: string[];
  division?: string | null;
  district?: string | null;
  upazila?: string | null;
  address?: string | null;
  isBreaking: boolean;
  isFeatured: boolean;
  status: ArticleStatus;
  publishedAt?: string | null;
  views: number;
  socialLinks?: ISocialLinks | null;
  categoryId: string;
  authorId: string;
  category: IArticleCategory;
  author: IArticleAuthor;
  relatedArticles?: IRelatedArticle[];
  secondaryCategoryIds?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface ICreateArticlePayload {
  categoryId: string;
  title: string;
  subtitle?: string;
  excerpt: string;
  content: string;
  language?: ArticleLanguage;
  newsType?: NewsType;
  priority?: number;
  breakingOrder?: number;

  thumbnail: File;
  thumbnailCaption?: string;
  videoUrl?: string;

  source?: string;
  reporterName?: string;
  editorName?: string;
  tags?: string[];

  division?: string;
  district?: string;
  upazila?: string;
  address?: string;

  isBreaking?: boolean;
  isFeatured?: boolean;
  status?: ArticleStatus;
  publishedAt?: string;

  relatedArticleIds?: string[];
  secondaryCategoryIds?: string[];
  socialLinks?: ISocialLinks | null;
}

export interface IUpdateArticlePayload {
  categoryId?: string;
  title?: string;
  subtitle?: string | null;
  excerpt?: string;
  content?: string;
  language?: ArticleLanguage;
  newsType?: NewsType;
  priority?: number;
  breakingOrder?: number;

  thumbnail?: File;
  thumbnailCaption?: string | null;
  videoUrl?: string | null;

  source?: string | null;
  reporterName?: string | null;
  editorName?: string | null;
  tags?: string[];

  division?: string | null;
  district?: string | null;
  upazila?: string | null;
  address?: string | null;

  isBreaking?: boolean;
  isFeatured?: boolean;
  status?: ArticleStatus;
  publishedAt?: string | null;

  relatedArticleIds?: string[];
  secondaryCategoryIds?: string[];
  socialLinks?: ISocialLinks | null;
}

export type ArticleSortBy = "latest" | "oldest" | "views" | "breaking";

export interface IArticleQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  categoryId?: string;
  division?: string;
  district?: string;
  language?: ArticleLanguage;
  newsType?: NewsType;
  isBreaking?: boolean;
  isFeatured?: boolean;
  status?: ArticleStatus;
  sortBy?: ArticleSortBy;
}

export interface IArticlePaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface IArticleListData {
  meta: IArticlePaginationMeta;
  data: IArticle[];
}

export interface IArticleResponse<T = IArticle> {
  statusCode: number;
  success: boolean;
  message: string;
  data: T;
}

export interface IArticleListResponse {
  meta: IArticlePaginationMeta;
  data: IArticle[];
}

export interface IBreakingArticle {
  articleId: string;
  title: string;
  slug?: string;
  breakingOrder?: number;
  createdAt: string;
}

// Kept as an alias so older imports continue to work.
export type IArticleSocialLinks = ISocialLinks;
