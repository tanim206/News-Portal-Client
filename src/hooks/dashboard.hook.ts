"use client";

import { useQuery } from "@tanstack/react-query";
import { getDashboardOverview } from "@/api/dashboard.api";

export function useDashboardOverview(from?: string, to?: string) {
  return useQuery({
    queryKey: ["dashboard-overview", from, to],
    queryFn: () => getDashboardOverview({ from, to }),
    select: (response) => response.data,
    staleTime: 60_000,
  });
}
