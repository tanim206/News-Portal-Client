import apiClient from "@/lib/apiClient";

export type DashboardOverview = {
  range: { from: string | null; to: string | null };
  kpis: {
    totalArticles: number;
    articlesInRange: number;
    publishedArticles: number;
    pendingArticles: number;
    draftArticles: number;
    categories: number;
    activeCategories: number;
    uniqueTags: number;
    users: number;
    activeAdministrators: number;
  };
  articleStatuses: { status: string; count: number }[];
  contentTypes: { newsType: string; count: number }[];
  publishingTrend: { date: string; count: number }[];
  categories: { categoryId: string; name: string; articleCount: number }[];
  authors: { authorId: string; name: string; articleCount: number }[];
  recentArticles: {
    articleId: string; title: string; status: string; createdAt: string; publishedAt: string | null;
    category: { name: string }; author: { fullName: string };
  }[];
  recentlyUpdated: {
    articleId: string; title: string; status: string; updatedAt: string; category: { name: string };
  }[];
};

export async function getDashboardOverview(params: { from?: string; to?: string }) {
  return apiClient<{ data: DashboardOverview }>("/dashboard/overview", { params });
}
