"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Clock3,
  FileText,
  Layers3,
  RefreshCw,
  Tag,
  Users,
  TrendingUp,
  BarChart3,
  Target,
  CheckCircle2,
  CircleDot,
} from "lucide-react";
import { useDashboardOverview } from "@/hooks/dashboard.hook";

type Period = "today" | "7d" | "30d" | "90d" | "month" | "year";

const ranges: { value: Period; label: string }[] = [
  { value: "today", label: "আজ" },
  { value: "7d", label: "৭ দিন" },
  { value: "30d", label: "৩০ দিন" },
  { value: "90d", label: "৯০ দিন" },
  { value: "month", label: "এই মাস" },
  { value: "year", label: "এই বছর" },
];

const statusColors: Record<string, string> = {
  PUBLISHED: "#176b45",
  DRAFT: "#d1a44b",
  PENDING: "#4c8db5",
  ARCHIVED: "#9ca3af",
};

const statusLabels: Record<string, string> = {
  PUBLISHED: "প্রকাশিত",
  DRAFT: "খসড়া",
  PENDING: "পর্যালোচনাধীন",
  ARCHIVED: "আর্কাইভ",
};

const contentLabels: Record<string, string> = {
  NEWS: "সংবাদ",
  ARTICLE: "আর্টিকেল",
  OPINION: "মতামত",
  EDITORIAL: "সম্পাদকীয়",
  FEATURE: "ফিচার",
  REPORT: "রিপোর্ট",
  INTERVIEW: "সাক্ষাৎকার",
  BLOG: "ব্লগ",
  VIDEO: "ভিডিও",
  BREAKING: "ব্রেকিং নিউজ",
};

const pretty = (value: string) =>
  value
    .toLowerCase()
    .replaceAll("_", " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());

const statusLabel = (value: string) => statusLabels[value] ?? pretty(value);

const contentLabel = (value: string) => contentLabels[value] ?? pretty(value);

const number = (value: number) => value.toLocaleString("bn-BD");

const dateLabel = (value: string) =>
  new Date(value).toLocaleDateString("bn-BD", {
    day: "numeric",
    month: "short",
  });

const fullDateLabel = (value: string) =>
  new Date(value).toLocaleDateString("bn-BD", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const localISO = (date: Date) => {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString();
};

function Empty({ children }: { children: string }) {
  return (
    <div className="flex min-h-36 items-center justify-center rounded-xl border border-dashed bg-muted/20 px-4 text-center text-sm text-muted-foreground">
      {children}
    </div>
  );
}

function Panel({
  title,
  subtitle,
  action,
  children,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="min-w-0 rounded-2xl border bg-card p-4 shadow-sm md:p-5">
      <div className="mb-5 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="font-semibold tracking-tight">{title}</h2>
          {subtitle && (
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              {subtitle}
            </p>
          )}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

/* -------------------------------------------------------
   Publishing Trend
------------------------------------------------------- */

function PublishingTrend({
  points,
  loading,
}: {
  points: { date: string; count: number }[];
  loading: boolean;
}) {
  const stats = useMemo(() => {
    const total = points.reduce((sum, item) => sum + item.count, 0);
    const activeDays = points.filter((item) => item.count > 0).length;
    const average = points.length ? total / points.length : 0;

    const peak = points.reduce(
      (best, item) => (item.count > best.count ? item : best),
      { date: "", count: 0 },
    );

    return { total, activeDays, average, peak };
  }, [points]);

  const maxCount = Math.max(1, ...points.map((item) => item.count));

  if (loading) {
    return (
      <div className="space-y-5">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-24 animate-pulse rounded-xl bg-muted"
            />
          ))}
        </div>
        <div className="h-72 animate-pulse rounded-xl bg-muted" />
      </div>
    );
  }

  if (!points.length) {
    return <Empty>এই সময়ে প্রকাশনার কোনো তথ্য পাওয়া যায়নি।</Empty>;
  }

  return (
    <div className="space-y-6">
      {/* Summary */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border bg-[#eaf1ec]/70 p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-[#176b45]">
              মোট প্রকাশিত
            </span>
            <BookOpen className="size-4 text-[#176b45]" />
          </div>
          <p className="mt-3 text-2xl font-bold tabular-nums text-[#176b45]">
            {number(stats.total)}
          </p>
          <p className="mt-1 text-[10px] text-muted-foreground">
            নির্বাচিত সময়ের মোট
          </p>
        </div>

        <div className="rounded-xl border bg-sky-50/70 p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-sky-700">
              দৈনিক গড়
            </span>
            <TrendingUp className="size-4 text-sky-700" />
          </div>
          <p className="mt-3 text-2xl font-bold tabular-nums text-sky-700">
            {number(Number(stats.average.toFixed(1)))}
          </p>
          <p className="mt-1 text-[10px] text-muted-foreground">
            প্রতিদিনের প্রকাশনা
          </p>
        </div>

        <div className="rounded-xl border bg-amber-50/70 p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-amber-700">
              সর্বোচ্চ প্রকাশনা
            </span>
            <Target className="size-4 text-amber-700" />
          </div>
          <p className="mt-3 text-2xl font-bold tabular-nums text-amber-700">
            {number(stats.peak.count)}
          </p>
          <p className="mt-1 truncate text-[10px] text-muted-foreground">
            {stats.peak.date ? fullDateLabel(stats.peak.date) : "তথ্য নেই"}
          </p>
        </div>

        <div className="rounded-xl border bg-violet-50/70 p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-violet-700">
              সক্রিয় দিন
            </span>
            <CalendarDays className="size-4 text-violet-700" />
          </div>
          <p className="mt-3 text-2xl font-bold tabular-nums text-violet-700">
            {number(stats.activeDays)}
          </p>
          <p className="mt-1 text-[10px] text-muted-foreground">
            প্রকাশনা হয়েছে এমন দিন
          </p>
        </div>
      </div>

      {/* Chart */}
      <div className="rounded-xl border bg-background p-3 sm:p-5">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold">প্রকাশনার পরিসংখ্যান</h3>
            <p className="mt-1 text-[11px] text-muted-foreground">
              প্রতিদিন কতটি আর্টিকেল প্রকাশিত হয়েছে
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-lg bg-[#eaf1ec] px-3 py-2 text-[11px] font-medium text-[#176b45]">
            <span className="size-2 rounded-full bg-[#176b45]" />
            প্রকাশিত আর্টিকেল
          </div>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-between pb-8">
            {[100, 75, 50, 25, 0].map((value) => (
              <div key={value} className="flex items-center gap-2">
                <span className="w-7 text-right text-[9px] text-muted-foreground">
                  {number(Math.ceil((maxCount * value) / 100))}
                </span>
                <div className="flex-1 border-t border-dashed border-muted" />
              </div>
            ))}
          </div>

          <div className="relative flex h-64 items-end gap-1 overflow-x-auto pb-8 pl-9 sm:gap-2">
            {points.map((item, index) => {
              const height =
                item.count > 0 ? Math.max(5, (item.count / maxCount) * 100) : 0;

              return (
                <div
                  key={`${item.date}-${index}`}
                  className="group relative flex h-full min-w-[18px] flex-1 flex-col items-center justify-end"
                  title={`${fullDateLabel(item.date)}: ${number(item.count)} টি প্রকাশিত`}
                >
                  <div className="pointer-events-none absolute bottom-full z-20 mb-2 hidden min-w-32 rounded-lg bg-slate-900 px-3 py-2 text-center text-[10px] text-white shadow-lg group-hover:block">
                    <p className="font-medium">{dateLabel(item.date)}</p>
                    <p className="mt-1 text-sm font-bold">
                      {number(item.count)} টি
                    </p>
                    <p className="text-slate-300">প্রকাশিত আর্টিকেল</p>
                  </div>

                  <div
                    className="relative w-full max-w-10 overflow-hidden rounded-t-md bg-[#eaf1ec]"
                    style={{ height: `${height}%` }}
                  >
                    <div
                      className="absolute inset-0 rounded-t-md bg-gradient-to-t from-[#176b45] to-[#4eaa7b] transition-all duration-300 group-hover:brightness-110"
                      style={{
                        opacity: item.count > 0 ? 1 : 0,
                      }}
                    />
                  </div>

                  {index % Math.max(1, Math.ceil(points.length / 10)) === 0 && (
                    <span className="absolute top-full mt-3 whitespace-nowrap text-[9px] text-muted-foreground">
                      {dateLabel(item.date)}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-[10px] text-muted-foreground">
          <span>শুরু: {dateLabel(points[0].date)}</span>
          <span>মোট {number(points.length)} দিনের তথ্য</span>
          <span>শেষ: {dateLabel(points[points.length - 1].date)}</span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------
   Daily Publishing Details - Separate Section
------------------------------------------------------- */

function DailyPublishingDetails({
  points,
  loading,
}: {
  points: { date: string; count: number }[];
  loading: boolean;
}) {
  const stats = useMemo(() => {
    const total = points.reduce((sum, item) => sum + item.count, 0);
    const activeDays = points.filter((item) => item.count > 0).length;
    const max = Math.max(0, ...points.map((item) => item.count));

    return { total, activeDays, max };
  }, [points]);

  if (loading) {
    return (
      <Panel
        title="দৈনিক প্রকাশনার বিস্তারিত"
        subtitle="প্রতিদিনের প্রকাশনার পূর্ণাঙ্গ রিপোর্ট"
      >
        <div className="grid gap-3 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-20 animate-pulse rounded-xl bg-muted"
            />
          ))}
        </div>
        <div className="mt-5 h-64 animate-pulse rounded-xl bg-muted" />
      </Panel>
    );
  }

  if (!points.length) {
    return (
      <Panel
        title="দৈনিক প্রকাশনার বিস্তারিত"
        subtitle="প্রতিদিনের প্রকাশনার পূর্ণাঙ্গ রিপোর্ট"
      >
        <Empty>দৈনিক প্রকাশনার কোনো তথ্য পাওয়া যায়নি।</Empty>
      </Panel>
    );
  }

  return (
    <Panel
      title="দৈনিক প্রকাশনার বিস্তারিত"
      subtitle="প্রতিদিনের প্রকাশনার সংখ্যা, তারিখ এবং মোট প্রকাশনায় অবদান"
    >
      {/* Daily Summary */}
      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-xl border bg-[#f2f7f3] p-4">
          <div className="flex items-center gap-2 text-xs text-[#176b45]">
            <BookOpen className="size-4" />
            মোট প্রকাশনা
          </div>
          <p className="mt-2 text-2xl font-bold text-[#176b45]">
            {number(stats.total)}
          </p>
          <p className="mt-1 text-[10px] text-muted-foreground">
            নির্বাচিত সময়ের মোট আর্টিকেল
          </p>
        </div>

        <div className="rounded-xl border bg-sky-50/70 p-4">
          <div className="flex items-center gap-2 text-xs text-sky-700">
            <CalendarDays className="size-4" />
            সক্রিয় প্রকাশনা দিবস
          </div>
          <p className="mt-2 text-2xl font-bold text-sky-700">
            {number(stats.activeDays)}
          </p>
          <p className="mt-1 text-[10px] text-muted-foreground">
            যেসব দিনে প্রকাশনা হয়েছে
          </p>
        </div>

        <div className="rounded-xl border bg-amber-50/70 p-4">
          <div className="flex items-center gap-2 text-xs text-amber-700">
            <TrendingUp className="size-4" />
            এক দিনে সর্বোচ্চ
          </div>
          <p className="mt-2 text-2xl font-bold text-amber-700">
            {number(stats.max)}
          </p>
          <p className="mt-1 text-[10px] text-muted-foreground">
            সর্বোচ্চ দৈনিক প্রকাশনা
          </p>
        </div>
      </div>

      {/* Daily List */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-sm font-semibold">প্রতিদিনের প্রকাশনা রিপোর্ট</h3>

        <span className="rounded-lg bg-muted px-3 py-1.5 text-[10px] text-muted-foreground">
          {number(points.length)} দিনের রেকর্ড
        </span>
      </div>

      <div className="overflow-hidden rounded-xl border">
        <div className="grid grid-cols-[1fr_auto] gap-3 border-b bg-muted/40 px-4 py-3 text-[11px] font-semibold text-muted-foreground sm:grid-cols-[1fr_100px_1.2fr_75px]">
          <span>তারিখ</span>
          <span className="text-right sm:text-center">প্রকাশনা</span>
          <span className="hidden sm:block">অবদান</span>
          <span className="hidden text-right sm:block">শতাংশ</span>
        </div>

        <div className="max-h-[430px] divide-y overflow-y-auto">
          {[...points].reverse().map((item, index) => {
            const percentage =
              stats.total > 0 ? (item.count / stats.total) * 100 : 0;

            const barWidth = stats.max > 0 ? (item.count / stats.max) * 100 : 0;

            return (
              <div
                key={`${item.date}-daily-${index}`}
                className="grid grid-cols-[1fr_auto] items-center gap-3 px-4 py-3 transition hover:bg-muted/30 sm:grid-cols-[1fr_100px_1.2fr_75px]"
              >
                <div className="min-w-0">
                  <p className="truncate text-xs font-medium">
                    {fullDateLabel(item.date)}
                  </p>
                  <p className="mt-1 text-[10px] text-muted-foreground">
                    {dateLabel(item.date)}
                  </p>
                </div>

                <div className="text-right sm:text-center">
                  <span className="inline-flex min-w-10 justify-center rounded-lg bg-[#eaf1ec] px-2 py-1.5 text-xs font-bold tabular-nums text-[#176b45]">
                    {number(item.count)}
                  </span>
                </div>

                <div className="hidden sm:block">
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-[#176b45] transition-all duration-300"
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>
                </div>

                <div className="hidden text-right text-xs font-medium tabular-nums text-muted-foreground sm:block">
                  {number(Number(percentage.toFixed(1)))}%
                </div>

                <div className="col-span-2 -mt-1 sm:hidden">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-[#176b45]"
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>
                    <span className="w-12 text-right text-[9px] text-muted-foreground">
                      {number(Number(percentage.toFixed(1)))}%
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[10px] text-muted-foreground">
        <span>
          সর্বশেষ প্রকাশনা: {dateLabel(points[points.length - 1].date)}
        </span>
        <span>মোট প্রকাশনা: {number(stats.total)}টি</span>
      </div>
    </Panel>
  );
}

/* -------------------------------------------------------
   Article Status
------------------------------------------------------- */

function ArticleStatus({
  statuses,
  loading,
}: {
  statuses: { status: string; count: number }[];
  loading: boolean;
}) {
  const total = statuses.reduce((sum, item) => sum + item.count, 0);

  const segments = useMemo(() => {
    let current = 0;

    return statuses.map((item) => {
      const percentage = total > 0 ? (item.count / total) * 100 : 0;

      const start = current;
      current += percentage;

      return {
        ...item,
        percentage,
        start,
        end: current,
        color: statusColors[item.status] ?? "#64748b",
      };
    });
  }, [statuses, total]);

  const published =
    statuses.find((item) => item.status === "PUBLISHED")?.count ?? 0;

  const pending =
    statuses.find((item) => item.status === "PENDING")?.count ?? 0;

  const drafts = statuses.find((item) => item.status === "DRAFT")?.count ?? 0;

  if (loading) {
    return (
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="h-64 animate-pulse rounded-xl bg-muted" />
        <div className="h-64 animate-pulse rounded-xl bg-muted" />
      </div>
    );
  }

  if (!total) {
    return <Empty>নির্বাচিত সময়ে কোনো আর্টিকেলের Status পাওয়া যায়নি।</Empty>;
  }

  const publishedPercentage = total > 0 ? (published / total) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="rounded-xl border bg-gradient-to-br from-[#f1f7f2] to-background p-4 sm:p-5">
        <div className="grid gap-5 sm:grid-cols-[180px_1fr] sm:items-center">
          <div className="flex justify-center">
            <div
              className="relative size-44 rounded-full"
              style={{
                background: `conic-gradient(${segments
                  .map((item) => `${item.color} ${item.start}% ${item.end}%`)
                  .join(", ")})`,
              }}
            >
              <div className="absolute inset-[17px] flex flex-col items-center justify-center rounded-full bg-card shadow-inner">
                <span className="text-[10px] font-medium text-muted-foreground">
                  মোট আর্টিকেল
                </span>
                <strong className="mt-1 text-3xl font-bold tabular-nums">
                  {number(total)}
                </strong>
                <span className="mt-1 text-[10px] text-muted-foreground">
                  সকল Status
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold">
                কনটেন্টের বর্তমান অবস্থা
              </h3>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                নির্বাচিত সময়ে তৈরি হওয়া আর্টিকেলগুলোর Status অনুযায়ী
                বিস্তারিত হিসাব।
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border bg-card p-3">
                <div className="flex items-center gap-2 text-[11px] text-[#176b45]">
                  <CheckCircle2 className="size-4" />
                  প্রকাশিত
                </div>
                <p className="mt-2 text-xl font-bold tabular-nums">
                  {number(published)}
                </p>
                <p className="mt-1 text-[10px] text-muted-foreground">
                  {number(Number(publishedPercentage.toFixed(1)))}% সম্পন্ন
                </p>
              </div>

              <div className="rounded-lg border bg-card p-3">
                <div className="flex items-center gap-2 text-[11px] text-amber-700">
                  <Clock3 className="size-4" />
                  পর্যালোচনাধীন
                </div>
                <p className="mt-2 text-xl font-bold tabular-nums">
                  {number(pending)}
                </p>
                <p className="mt-1 text-[10px] text-muted-foreground">
                  অপেক্ষমাণ আর্টিকেল
                </p>
              </div>

              <div className="rounded-lg border bg-card p-3">
                <div className="flex items-center gap-2 text-[11px] text-sky-700">
                  <FileText className="size-4" />
                  খসড়া
                </div>
                <p className="mt-2 text-xl font-bold tabular-nums">
                  {number(drafts)}
                </p>
                <p className="mt-1 text-[10px] text-muted-foreground">
                  অসম্পূর্ণ কনটেন্ট
                </p>
              </div>

              <div className="rounded-lg border bg-card p-3">
                <div className="flex items-center gap-2 text-[11px] text-violet-700">
                  <CircleDot className="size-4" />
                  অন্যান্য
                </div>
                <p className="mt-2 text-xl font-bold tabular-nums">
                  {number(Math.max(0, total - published - pending - drafts))}
                </p>
                <p className="mt-1 text-[10px] text-muted-foreground">
                  অন্যান্য Status
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-sm font-semibold">Status অনুযায়ী বিস্তারিত</h3>
          <span className="text-[10px] text-muted-foreground">
            {number(segments.length)} ধরনের Status
          </span>
        </div>

        <div className="space-y-4">
          {segments.map((item) => (
            <div key={item.status}>
              <div className="mb-2 flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    className="size-3 shrink-0 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="truncate text-xs font-medium">
                    {statusLabel(item.status)}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <span className="text-xs font-semibold tabular-nums">
                    {number(item.count)}
                  </span>
                  <span className="w-12 text-right text-[10px] text-muted-foreground">
                    {number(Number(item.percentage.toFixed(1)))}%
                  </span>
                </div>
              </div>

              <div className="h-2.5 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${item.percentage}%`,
                    backgroundColor: item.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-[#dce9df] bg-[#f4f8f4] p-4">
        <div className="flex items-start gap-3">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#e1eee4] text-[#176b45]">
            <Activity className="size-4" />
          </div>
          <div>
            <h3 className="text-xs font-semibold text-[#176b45]">
              প্রকাশনার অগ্রগতি
            </h3>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              মোট {number(total)}টি আর্টিকেলের মধ্যে {number(published)}টি
              প্রকাশিত হয়েছে। প্রকাশনার হার{" "}
              {number(Number(publishedPercentage.toFixed(1)))}%।
              {pending > 0 &&
                ` বর্তমানে ${number(pending)}টি আর্টিকেল পর্যালোচনার অপেক্ষায় রয়েছে।`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------
   Main Dashboard
------------------------------------------------------- */

export default function DashboardOverviewPage() {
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

  const kpis = data
    ? [
        {
          label: "মোট আর্টিকেল",
          value: data.kpis.totalArticles,
          note: `${number(data.kpis.articlesInRange)}টি এই সময়ে তৈরি`,
          icon: FileText,
          tone: "text-[#176b45] bg-[#eaf1ec]",
        },
        {
          label: "প্রকাশিত",
          value: data.kpis.publishedArticles,
          note: "নির্বাচিত সময়ে",
          icon: BookOpen,
          tone: "text-sky-700 bg-sky-50",
        },
        {
          label: "পর্যালোচনাধীন",
          value: data.kpis.pendingArticles,
          note: "অপেক্ষমাণ আর্টিকেল",
          icon: Clock3,
          tone: "text-amber-700 bg-amber-50",
        },
        {
          label: "ক্যাটাগরি",
          value: data.kpis.categories,
          note: `${number(data.kpis.activeCategories)}টি সক্রিয়`,
          icon: Layers3,
          tone: "text-violet-700 bg-violet-50",
        },
        {
          label: "ইউনিক ট্যাগ",
          value: data.kpis.uniqueTags,
          note: "নির্বাচিত আর্টিকেলসমূহে",
          icon: Tag,
          tone: "text-rose-700 bg-rose-50",
        },
        {
          label: "ব্যবহারকারী",
          value: data.kpis.users,
          note: `${number(data.kpis.activeAdministrators)} জন সক্রিয় অ্যাডমিন`,
          icon: Users,
          tone: "text-slate-700 bg-slate-100",
        },
      ]
    : [];

  return (
    <main className="mx-auto max-w-[1500px] space-y-6 p-4 md:p-7">
      {/* Header */}
      <header className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
        <div>
          <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
            ড্যাশবোর্ড ওভারভিউ
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            আপনার নিউজ পোর্টালের সার্বিক কার্যক্রম, প্রকাশনা এবং পারফরম্যান্সের
            বিস্তারিত চিত্র।
          </p>

          <p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
            <CalendarDays className="size-3.5" />
            {new Date().toLocaleDateString("bn-BD", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap rounded-xl border bg-card p-1">
            {ranges.map((range) => (
              <button
                key={range.value}
                onClick={() => setPeriod(range.value)}
                className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
                  period === range.value
                    ? "bg-[#176b45] text-white shadow-sm"
                    : "text-muted-foreground hover:bg-muted"
                }`}
              >
                {range.label}
              </button>
            ))}
          </div>

          <button
            aria-label="ড্যাশবোর্ড রিফ্রেশ করুন"
            onClick={refresh}
            disabled={refreshing}
            className="inline-flex size-10 items-center justify-center rounded-xl border bg-card transition hover:bg-muted disabled:opacity-50"
          >
            <RefreshCw
              className={`size-4 ${refreshing ? "animate-spin" : ""}`}
            />
          </button>
        </div>
      </header>

      {/* Error */}
      {query.isError && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
        >
          <span>
            ড্যাশবোর্ডের তথ্য লোড করা যায়নি। ইন্টারনেট সংযোগ পরীক্ষা করে আবার
            চেষ্টা করুন।
          </span>

          <button
            onClick={refresh}
            className="shrink-0 font-semibold underline"
          >
            আবার চেষ্টা করুন
          </button>
        </div>
      )}

      {/* KPI */}
      <section
        aria-label="মূল পরিসংখ্যান"
        className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6"
      >
        {query.isLoading
          ? Array.from({ length: 6 }, (_, index) => (
              <div
                key={index}
                className="h-32 animate-pulse rounded-xl border bg-card"
              />
            ))
          : kpis.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border bg-card p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-foreground">
                    {item.label}
                  </span>

                  <span
                    className={`flex size-9 items-center justify-center rounded-xl ${item.tone}`}
                  >
                    <item.icon className="size-4" />
                  </span>
                </div>

                <div className="mt-3 text-2xl font-bold tabular-nums">
                  {number(item.value)}
                </div>

                <p className="mt-1 truncate text-[11px] text-muted-foreground">
                  {item.note}
                </p>
              </div>
            ))}
      </section>

      {/* Publishing Trend & Article Status */}
      <section className="space-y-4">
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

        <div className="grid gap-5 xl:grid-cols-[1.55fr_1fr]">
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

      {/* Daily Publishing Details - Separate Full Width Section */}
      <section>
        <DailyPublishingDetails
          points={chartPoints}
          loading={query.isLoading}
        />
      </section>

      {/* Categories and Content Types */}
      <div className="grid gap-5 xl:grid-cols-2">
        <Panel
          title="সর্বাধিক সক্রিয় ক্যাটাগরি"
          subtitle="নির্বাচিত সময়ে ক্যাটাগরি অনুযায়ী আর্টিকেলের সংখ্যা"
          action={
            <Link
              href="/categories"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#176b45] hover:underline"
            >
              সব দেখুন <ArrowRight className="size-3" />
            </Link>
          }
        >
          {query.isLoading ? (
            <div className="h-48 animate-pulse rounded-lg bg-muted" />
          ) : data?.categories.length ? (
            <div className="space-y-4">
              {data.categories.map((item) => {
                const max = Math.max(
                  1,
                  ...data.categories.map((category) => category.articleCount),
                );

                return (
                  <div key={item.categoryId}>
                    <div className="mb-1.5 flex justify-between gap-3 text-xs">
                      <span className="truncate">{item.name}</span>
                      <span className="font-semibold tabular-nums">
                        {number(item.articleCount)}
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-[#176b45]"
                        style={{
                          width: `${(item.articleCount / max) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <Empty>এই সময়ে কোনো ক্যাটাগরিতে কার্যক্রম পাওয়া যায়নি।</Empty>
          )}
        </Panel>

        <Panel
          title="কনটেন্টের ধরন"
          subtitle="নির্বাচিত সময়ে বিভিন্ন ধরনের কনটেন্টের পরিসংখ্যান"
        >
          {query.isLoading ? (
            <div className="h-48 animate-pulse rounded-lg bg-muted" />
          ) : data?.contentTypes.some((row) => row.count) ? (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {data.contentTypes
                .filter((row) => row.count)
                .map((row) => (
                  <div
                    key={row.newsType}
                    className="rounded-xl border bg-card p-3 transition hover:bg-muted/30"
                  >
                    <div className="text-xs text-muted-foreground">
                      {contentLabel(row.newsType)}
                    </div>
                    <div className="mt-2 text-xl font-semibold tabular-nums">
                      {number(row.count)}
                    </div>
                  </div>
                ))}
            </div>
          ) : (
            <Empty>কনটেন্টের কোনো তথ্য পাওয়া যায়নি।</Empty>
          )}
        </Panel>
      </div>

      {/* Recent Articles and Contributors */}
      <div className="grid gap-5 xl:grid-cols-[1.4fr_1fr]">
        <Panel
          title="সাম্প্রতিক আর্টিকেল"
          subtitle="নির্বাচিত সময়ে তৈরি হওয়া সর্বশেষ আর্টিকেল"
          action={
            <Link
              href="/articles"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#176b45]"
            >
              আর্টিকেল পরিচালনা <ArrowRight className="size-3" />
            </Link>
          }
        >
          {query.isLoading ? (
            <div className="h-56 animate-pulse rounded-lg bg-muted" />
          ) : data?.recentArticles.length ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-xs">
                <thead>
                  <tr className="border-b text-muted-foreground">
                    <th className="pb-3 font-medium">আর্টিকেল</th>
                    <th className="pb-3 font-medium">ক্যাটাগরি</th>
                    <th className="pb-3 font-medium">লেখক</th>
                    <th className="pb-3 font-medium">অবস্থা</th>
                    <th className="pb-3 font-medium">তারিখ</th>
                  </tr>
                </thead>

                <tbody>
                  {data.recentArticles.map((article) => (
                    <tr
                      key={article.articleId}
                      className="border-b last:border-0"
                    >
                      <td className="max-w-[240px] py-3 pr-4">
                        <Link
                          title={article.title}
                          href={`/articles/${article.articleId}`}
                          className="block truncate font-medium hover:text-[#176b45]"
                        >
                          {article.title}
                        </Link>
                      </td>

                      <td className="py-3 pr-4 text-muted-foreground">
                        {article.category.name}
                      </td>

                      <td className="py-3 pr-4 text-muted-foreground">
                        {article.author.fullName}
                      </td>

                      <td className="py-3 pr-4">
                        <span className="rounded-full bg-muted px-2 py-1 text-[10px]">
                          {statusLabel(article.status)}
                        </span>
                      </td>

                      <td className="whitespace-nowrap py-3 text-muted-foreground">
                        {dateLabel(article.createdAt)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <Empty>এই সময়ে কোনো আর্টিকেল তৈরি হয়নি।</Empty>
          )}
        </Panel>

        <Panel
          title="সর্বাধিক অবদানকারী"
          subtitle="আর্টিকেল তৈরির সংখ্যার ভিত্তিতে লেখকদের তালিকা"
        >
          {query.isLoading ? (
            <div className="h-56 animate-pulse rounded-lg bg-muted" />
          ) : data?.authors.length ? (
            <div className="space-y-1">
              {data.authors.map((author, index) => (
                <div
                  key={author.authorId}
                  className="flex items-center gap-3 rounded-lg px-2 py-3 transition hover:bg-muted/60"
                >
                  <span className="flex size-9 items-center justify-center rounded-full bg-[#eaf1ec] text-xs font-semibold text-[#176b45]">
                    {number(index + 1)}
                  </span>

                  <span className="min-w-0 flex-1 truncate text-sm font-medium">
                    {author.name}
                  </span>

                  <span className="shrink-0 text-xs text-muted-foreground">
                    {number(author.articleCount)}টি আর্টিকেল
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <Empty>কোনো লেখকের তথ্য পাওয়া যায়নি।</Empty>
          )}
        </Panel>
      </div>

      {/* Recently Updated */}
      <Panel
        title="সম্প্রতি আপডেট করা হয়েছে"
        subtitle="সর্বশেষ সম্পাদিত কনটেন্টসমূহ"
        action={
          <Link
            href="/articles"
            className="inline-flex items-center gap-1 text-xs font-medium text-[#176b45]"
          >
            সব আর্টিকেল <ArrowRight className="size-3" />
          </Link>
        }
      >
        {query.isLoading ? (
          <div className="h-28 animate-pulse rounded-lg bg-muted" />
        ) : data?.recentlyUpdated.length ? (
          <div className="grid gap-2 md:grid-cols-2 xl:grid-cols-3">
            {data.recentlyUpdated.map((article) => (
              <Link
                key={article.articleId}
                href={`/articles/${article.articleId}`}
                className="flex min-w-0 items-start gap-3 rounded-xl border p-3 transition hover:border-[#176b45]/40 hover:bg-muted/40"
              >
                <FileText className="mt-0.5 size-4 shrink-0 text-[#176b45]" />

                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">
                    {article.title}
                  </span>

                  <span className="mt-1 block text-[11px] text-muted-foreground">
                    {article.category.name} · {statusLabel(article.status)}
                  </span>
                </span>

                <span className="shrink-0 text-[10px] text-muted-foreground">
                  {dateLabel(article.updatedAt)}
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <Empty>সম্প্রতি আপডেট করা কোনো কনটেন্ট পাওয়া যায়নি।</Empty>
        )}
      </Panel>

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-[11px] text-muted-foreground">
        <span>নিউজ পোর্টাল · সম্পাদকীয় পরিসংখ্যান · লাইভ ডাটাবেজ</span>

        <span className="inline-flex items-center gap-1">
          <ArrowUpRight className="size-3" />
          সর্বশেষ তথ্য
        </span>
      </div>
    </main>
  );
}
