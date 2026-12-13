import apiClient from "@/lib/apiClient";

export type MediaItem = {
  id: string;
  originalName: string;
  filename: string;
  url: string;
  publicId: string;
  mimeType: string;
  mediaType: "image" | "video";
  size: number;
  width: number | null;
  height: number | null;
  altText: string | null;
  caption: string | null;
  description: string | null;
  tags: string[];
  createdAt: string;
  uploadedBy?: { fullName: string };
  _count?: { articles: number };
};

type ApiResult<T> = {
  success: boolean;
  data: T;
  meta?: { page: number; limit: number; total: number; totalPages: number };
  message: string;
};

export async function getMedia(
  params: Record<string, string | number | undefined>,
) {
  return apiClient<ApiResult<MediaItem[]>>("/media", { params });
}
export async function getMediaStats() {
  return apiClient<
    ApiResult<{
      total: number;
      images: number;
      videos: number;
      storageUsed: number;
    }>
  >("/media/stats");
}
export async function uploadMedia(files: File[]) {
  const body = new FormData();
  for (const file of files) body.append("files", file);
  return apiClient<ApiResult<MediaItem[]>>("/media/upload", {
    method: "POST",
    body,
  });
}
export async function updateMedia(
  id: string,
  metadata: Pick<MediaItem, "altText" | "caption" | "description" | "tags">,
) {
  return apiClient<ApiResult<MediaItem>>(`/media/${id}`, {
    method: "PATCH",
    body: metadata,
  });
}
export async function deleteMedia(ids: string[]) {
  return apiClient<ApiResult<{ deleted: number }>>(
    ids.length === 1 ? `/media/${ids[0]}` : "/media/bulk-delete",
    {
      method: ids.length === 1 ? "DELETE" : "POST",
      ...(ids.length > 1 ? { body: { ids } } : {}),
    },
  );
}
