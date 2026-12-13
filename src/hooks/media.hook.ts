"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  deleteMedia,
  getMedia,
  getMediaStats,
  updateMedia,
  uploadMedia,
} from "@/api/media.api";

export function useGetMedia(
  params: Record<string, string | number | undefined>,
) {
  return useQuery({
    queryKey: ["media", params],
    queryFn: () => getMedia(params),
  });
}
export function useGetMediaStats() {
  return useQuery({ queryKey: ["media-stats"], queryFn: getMediaStats });
}
export function useUploadMedia() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: uploadMedia,
    onSuccess: async () => {
      await Promise.all([
        client.invalidateQueries({ queryKey: ["media"] }),
        client.invalidateQueries({ queryKey: ["media-stats"] }),
      ]);
    },
  });
}
export function useUpdateMedia() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({
      id,
      data,
    }: Parameters<typeof updateMedia> extends [string, infer T]
      ? { id: string; data: T }
      : never) => updateMedia(id, data),
    onSuccess: () => client.invalidateQueries({ queryKey: ["media"] }),
  });
}
export function useDeleteMedia() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: deleteMedia,
    onSuccess: async () => {
      await Promise.all([
        client.invalidateQueries({ queryKey: ["media"] }),
        client.invalidateQueries({ queryKey: ["media-stats"] }),
      ]);
    },
  });
}
