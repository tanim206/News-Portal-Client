"use client";

import { useMemo, useState } from "react";
import { BarChart3 } from "lucide-react";

import { useDashboardOverview } from "@/hooks/dashboard.hook";

import { localISO, type Period } from "./dashboard-utils";

import {
  Panel,
  DashboardHeader,
  DashboardKpis,
  PublishingTrend,
  DailyPublishingDetails,
  ArticleStatus,
  CategoryStats,
  ContentTypeStats,
  RecentArticles,
  TopAuthors,
  RecentlyUpdated,
  DashboardFooter,
} from "./dashboard-sections";

export default function DashboardOverview() {
  const [period, setPeriod] = useState<Period>("30d");
  const [refreshing, setRefreshing] = useState(false);

  const dates = useMemo(() => {
    const now = new Date();
    const from = new Date(now);

    from.setHours(0, 0, 0, 0);

    if (period === "7d") from.setDate(now.getDate() - 6);
    if (period === "30d") from.setDate(now.getDate() - 29);
    if (period === "90d") from.setDate(now.getDate() - 89);
    if (period === "month") from.setDate(1);

    if (period === "year") {
      from.setMonth(0, 1);
    }

    return {
      from: localISO(from),
      to: localISO(now),
    };
  }, [period]);

  const query = useDashboardOverview(dates.from, dates.to);
  const data = query.data;

  const chartPoints = data?.publishingTrend ?? [];
  const articleStatuses = data?.articleStatuses ?? [];

  const refresh = async () => {
    setRefreshing(true);

    try {
      await query.refetch();
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <main className="mx-auto w-full max-w-[1500px] min-w-0 space-y-6 p-4 md:p-7">
      {/* Header */}
      <DashboardHeader
        period={period}
        setPeriod={setPeriod}
        refreshing={refreshing}
        onRefresh={refresh}
      />

      {/* Error */}
      {query.isError && (
        <div
          role="alert"
          className="flex flex-col justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 sm:flex-row sm:items-center"
        >
          <span>
            ড্যাশবোর্ডের তথ্য লোড করা যায়নি। ইন্টারনেট সংযোগ পরীক্ষা করে আবার
            চেষ্টা করুন।
          </span>

          <button
            onClick={refresh}
            disabled={refreshing}
            className="shrink-0 font-semibold underline disabled:opacity-50"
          >
            আবার চেষ্টা করুন
          </button>
        </div>
      )}

      {/* KPI */}
      <DashboardKpis kpis={data?.kpis} loading={query.isLoading} />

      {/* Publishing Trend & Article Status */}
      <section className="min-w-0 space-y-4">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="size-5 text-[#176b45]" />
            <h2 className="text-lg font-bold tracking-tight">
              প্রকাশনা ও আর্টিকেলের অবস্থা
            </h2>
          </div>

          <p className="mt-1 text-xs text-muted-foreground">
            প্রকাশনার প্রবণতা এবং আর্টিকেলের বর্তমান Status-এর বিস্তারিত
            বিশ্লেষণ।
          </p>
        </div>

        <div className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-[1.55fr_1fr]">
          <Panel
            title="প্রকাশনার প্রবণতা"
            subtitle="নির্বাচিত সময়ে প্রতিদিনের প্রকাশনা এবং পরিসংখ্যান"
          >
            <PublishingTrend points={chartPoints} loading={query.isLoading} />
          </Panel>

          <Panel
            title="আর্টিকেলের অবস্থা"
            subtitle="Status অনুযায়ী আর্টিকেলের সংখ্যা ও শতকরা হার"
          >
            <ArticleStatus
              statuses={articleStatuses}
              loading={query.isLoading}
            />
          </Panel>
        </div>
      </section>

      {/* Daily Publishing Details */}
      <section className="min-w-0 w-full">
        <DailyPublishingDetails
          points={chartPoints}
          loading={query.isLoading}
        />
      </section>

      {/* Categories & Content Types */}
      <section className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-2">
        <CategoryStats
          categories={data?.categories ?? []}
          loading={query.isLoading}
        />

        <ContentTypeStats
          contentTypes={data?.contentTypes ?? []}
          loading={query.isLoading}
        />
      </section>

      {/* Recent Articles & Top Authors */}
      <section className="grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-[1.4fr_1fr]">
        <RecentArticles
          articles={data?.recentArticles ?? []}
          loading={query.isLoading}
        />

        <TopAuthors authors={data?.authors ?? []} loading={query.isLoading} />
      </section>

      {/* Recently Updated */}
      <section className="min-w-0">
        <RecentlyUpdated
          articles={data?.recentlyUpdated ?? []}
          loading={query.isLoading}
        />
      </section>

      {/* Footer */}
      <DashboardFooter />
    </main>
  );
}
