"use client";

import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createArticle,
  deleteArticle,
  getAdminArticleById,
  getAllArticlesForAdmin,
  getAllPublishedArticles,
  getBreakingNews,
  getFeaturedArticles,
  getSinglePublishedArticle,
  getSameCategoryRelatedArticles,
  reorderBreakingNews,
  updateArticle,
} from "@/api/article.api";

import { toast } from "@/components/ui/toast";

import type {
  IArticleQueryParams,
  ICreateArticlePayload,
  IUpdateArticlePayload,
} from "@/types";

function getErrorMessage(error: unknown): string {
  const err = error as {
    data?: { message?: string };
    message?: string;
  };

  return (
    err?.data?.message ||
    err?.message ||
    "Something went wrong. Please try again."
  );
}

function invalidateArticleQueries(
  queryClient: ReturnType<typeof useQueryClient>,
) {
  const keys = [
    ["admin-articles"],
    ["published-articles"],
    ["article"],
    ["breaking-news"],
    ["featured-articles"],
  ];

  keys.forEach((queryKey) => {
    queryClient.invalidateQueries({ queryKey });
  });
}

// GET ALL ARTICLES - ADMIN
export function useGetAllArticlesForAdmin(params?: IArticleQueryParams) {
  return useQuery({
    queryKey: ["admin-articles", params],
    queryFn: () => getAllArticlesForAdmin(params),
    select: (res) => ({
      articles: res.data?.data ?? [],
      meta: res.data?.meta ?? {
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 0,
      },
    }),
  });
}

export const useGetAllPublishedArticles = (
  params?: IArticleQueryParams,
  enabled = true,
) => {
  return useQuery({
    queryKey: ["published-articles", params],
    queryFn: () => getAllPublishedArticles(params),
    enabled,
    select: (res) => ({
      articles: res.data?.data ?? [],
      meta: res.data?.meta ?? {
        page: 1,
        limit: 12,
        total: 0,
        totalPages: 0,
      },
    }),
  });
};
// GET SINGLE ARTICLE FOR ADMIN EDIT
export function useGetAdminArticle(articleId: string) {
  return useQuery({
    queryKey: ["admin-article", articleId],
    queryFn: () => getAdminArticleById(articleId),
    enabled: Boolean(articleId),
  });
}

// GET SINGLE ARTICLE
export const useSinglePublishedArticle = (articleId: string) => {
  return useQuery({
    queryKey: ["article", articleId],
    queryFn: () => getSinglePublishedArticle(articleId),
    enabled: Boolean(articleId),
  });
};

// GET SAME CATEGORY RELATED ARTICLES
export function useGetSameCategoryRelatedArticles(
  articleId: string,
  limit = 3,
) {
  return useQuery({
    queryKey: ["same-category-related", articleId, limit],
    queryFn: () => getSameCategoryRelatedArticles(articleId, limit),
    select: (res) => res.data ?? [],
    enabled: Boolean(articleId),
  });
}

// GET BREAKING NEWS
export function useGetBreakingNews(limit = 10) {
  return useQuery({
    queryKey: ["breaking-news", limit],
    queryFn: () => getBreakingNews(limit),
    // Keep the ticker in the editorial order saved from the admin page.
    select: (res) =>
      [...(res.data ?? [])].sort(
        (a, b) => (a.breakingOrder ?? 0) - (b.breakingOrder ?? 0),
      ),
  });
}

// GET FEATURED ARTICLES
export function useGetFeaturedArticles(limit = 10) {
  return useQuery({
    queryKey: ["featured-articles", limit],
    queryFn: () => getFeaturedArticles(limit),
    select: (res) => res.data ?? [],
  });
}

// REORDER BREAKING NEWS
export function useReorderBreakingNews() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (articleIds: string[]) => reorderBreakingNews(articleIds),

    onSuccess: (res) => {
      toast.add({
        title: "Order updated",
        description: res.message || "Breaking news order updated successfully",
        type: "success",
      });

      invalidateArticleQueries(queryClient);
    },

    onError: (error) => {
      toast.add({
        title: "Order update failed",
        description: getErrorMessage(error),
        type: "error",
      });
    },
  });
}

// CREATE ARTICLE
export function useCreateArticle() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (payload: ICreateArticlePayload) => createArticle(payload),

    onSuccess: (res) => {
      toast.add({
        title: "Article created",
        description: res.message || "Article created successfully",
        type: "success",
      });

      invalidateArticleQueries(queryClient);

      router.push("/articles");
    },

    onError: (error) => {
      toast.add({
        title: "Creation failed",
        description: getErrorMessage(error),
        type: "error",
      });
    },
  });
}

// UPDATE ARTICLE
// UPDATE ARTICLE
export function useUpdateArticle() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: ({
      articleId,
      payload,
    }: {
      articleId: string;
      payload: IUpdateArticlePayload;
    }) => updateArticle(articleId, payload),

    onSuccess: (res) => {
      toast.add({
        title: "Article updated",
        description: res.message || "Article updated successfully",
        type: "success",
      });

      invalidateArticleQueries(queryClient);

      // Redirect to Admin Article Table
      router.push("/articles");
    },

    onError: (error) => {
      toast.add({
        title: "Update failed",
        description: getErrorMessage(error),
        type: "error",
      });
    },
  });
}

// UPDATE ARTICLE FIELDS (table toggles, no redirect)
export function useUpdateArticleFields() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      articleId,
      payload,
    }: {
      articleId: string;
      payload: IUpdateArticlePayload;
    }) => updateArticle(articleId, payload),

    onSuccess: (res) => {
      toast.add({
        title: "Article updated",
        description: res.message || "Article updated successfully",
        type: "success",
      });

      invalidateArticleQueries(queryClient);
    },

    onError: (error) => {
      toast.add({
        title: "Update failed",
        description: getErrorMessage(error),
        type: "error",
      });
    },
  });
}

// DELETE ARTICLE
export function useDeleteArticle() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteArticle,

    onSuccess: (res) => {
      toast.add({
        title: "Article deleted",
        description: res.message || "Article deleted successfully",
        type: "success",
      });

      invalidateArticleQueries(queryClient);
    },

    onError: (error) => {
      toast.add({
        title: "Delete failed",
        description: getErrorMessage(error),
        type: "error",
      });
    },
  });
}
