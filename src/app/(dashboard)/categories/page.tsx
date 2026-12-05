"use client";

import { useState } from "react";
import { FolderOpen, Layers3, CheckCircle2 } from "lucide-react";

import { useGetAllCategories } from "@/hooks/category.hook";

import { CategoryHeader } from "@/components/modules/admin/category/CategoryHeader";
import { CategoryTable } from "@/components/modules/admin/category/CategoryTable";

function toBanglaNumber(value: number | string | undefined | null): string {
  const num = Number(value ?? 0);

  if (Number.isNaN(num)) return "০";

  return new Intl.NumberFormat("bn-BD", {
    useGrouping: false,
  }).format(num);
}

function CategoryStat({
  label,
  value,
  icon: Icon,
  description,
  color,
  background,
}: {
  label: string;
  value: number;
  icon: React.ElementType;
  description: string;
  color: string;
  background: string;
}) {
  return (
    <div className="group relative isolate overflow-hidden rounded-xl border border-[#E7ECE8] bg-white p-4 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#176B45]/25 hover:shadow-[0_5px_20px_rgba(23,107,69,0.07)]">
      {/* Top Right Decorative Circle */}
      <div
        className="pointer-events-none absolute -right-9 -top-9 -z-10 size-24 rounded-full opacity-60 transition-all duration-500 ease-out group-hover:scale-[2.1] group-hover:opacity-100"
        style={{ backgroundColor: background }}
      />

      <div className="relative flex items-start justify-between">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#718078]">{label}</p>

          <h3 className="text-2xl font-bold tracking-tight text-[#20372A] tabular-nums">
            {toBanglaNumber(value)}
          </h3>

          <p className="text-[11px] text-[#87938B]">{description}</p>
        </div>

        <div
          className="flex size-10 shrink-0 items-center justify-center rounded-lg transition-all duration-300 group-hover:scale-105 group-hover:bg-[#176B45] group-hover:text-white"
          style={{
            color,
            backgroundColor: background,
          }}
        >
          <Icon size={18} strokeWidth={1.8} />
        </div>
      </div>

      {/* Bottom Accent */}
      <div
        className="absolute bottom-0 left-0 h-[2px] w-0 rounded-full transition-all duration-500 ease-out group-hover:w-full"
        style={{ backgroundColor: color }}
      />
    </div>
  );
}

export default function CategoriesPage() {
  const [search, setSearch] = useState("");

  const { data, isPending, isError, error, refetch } = useGetAllCategories({
    search: search.trim() || undefined,
    page: 1,
    limit: 100,
  });

  const categories = data?.categories ?? [];
  const total = data?.meta.total ?? 0;

  const activeCount = categories.filter((category) => category.isActive).length;

  const inactiveCount = categories.filter(
    (category) => !category.isActive,
  ).length;

  return (
    <div className="min-h-full space-y-6">
      <CategoryHeader search={search} onSearchChange={setSearch} />

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
        <CategoryStat
          label="মোট ক্যাটাগরি"
          value={total}
          icon={Layers3}
          description="সর্বমোট সংবাদ ক্যাটাগরি"
          color="#176B45"
          background="#E8F3EC"
        />

        <CategoryStat
          label="অ্যাক্টিভ ক্যাটাগরি"
          value={activeCount}
          icon={CheckCircle2}
          description="বর্তমানে সক্রিয় রয়েছে"
          color="#25865B"
          background="#E8F5ED"
        />

        <CategoryStat
          label="ইনঅ্যাক্টিভ ক্যাটাগরি"
          value={inactiveCount}
          icon={FolderOpen}
          description="বর্তমানে নিষ্ক্রিয় রয়েছে"
          color="#C47A43"
          background="#F9F0E7"
        />
      </div>

      {/* Category Table */}
      <section className="overflow-hidden rounded-xl border border-[#E7ECE8] bg-white">
        <div className="flex flex-col gap-3 border-b border-[#E9EEEA] px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-sm font-semibold text-[#20372A]">
              সকল ক্যাটাগরি
            </h2>

            <p className="mt-1 text-xs text-muted-foreground">
              আপনার সংবাদ ক্যাটাগরিগুলো দেখুন এবং পরিচালনা করুন।
            </p>
          </div>

          <span className="w-fit rounded-md border border-[#176B45]/10 bg-[#EAF3ED] px-3 py-1.5 text-xs font-medium text-[#176B45]">
            মোট {toBanglaNumber(total)}টি রেকর্ড
          </span>
        </div>

        <div className="p-3 sm:p-4">
          {isError ? (
            <div className="rounded-lg border border-red-200 bg-red-50/50 p-6 text-center">
              <p className="text-sm font-medium text-red-600">
                ক্যাটাগরি লোড করা যায়নি
              </p>

              <p className="mt-1 text-xs text-muted-foreground">
                {(error as Error)?.message || "অনুগ্রহ করে আবার চেষ্টা করুন।"}
              </p>

              <button
                type="button"
                onClick={() => refetch()}
                className="mt-3 rounded-lg bg-[#176B45] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#104B34]"
              >
                আবার চেষ্টা করুন
              </button>
            </div>
          ) : (
            <CategoryTable categories={categories} loading={isPending} />
          )}
        </div>
      </section>
    </div>
  );
}
