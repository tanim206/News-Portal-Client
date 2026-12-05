"use client";

import Link from "next/link";
import { Plus, Search, X, RotateCcw } from "lucide-react";

import { Input } from "@/components/ui/input";

interface CategoryHeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
}

export function CategoryHeader({
  search,
  onSearchChange,
}: CategoryHeaderProps) {
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs font-medium text-[#176B45]">
          <span className="size-2 rounded-full bg-[#176B45]" />
          কনটেন্ট ম্যানেজমেন্ট
        </div>

        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#183D2B] sm:text-3xl">
            সংবাদ ক্যাটাগরিসমূহ
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            আপনার সংবাদ ক্যাটাগরিগুলো পরিচালনা ও গুছিয়ে রাখুন।
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="ক্যাটাগরি খুঁজুন..."
            className="h-10 rounded-lg border-[#E2EAE4] bg-white pl-9 pr-9 text-sm shadow-none focus-visible:border-[#176B45] focus-visible:ring-[#176B45]/15"
          />

          {search && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="অনুসন্ধান মুছুন"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-[#176B45]"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSearchChange("")}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-[#E2EAE4] bg-white px-3.5 text-sm font-medium text-[#52645A] transition-all duration-200 hover:border-[#176B45]/30 hover:bg-[#F3F8F4] hover:text-[#176B45]"
        >
          <RotateCcw className="size-4" />
          রিসেট
        </button>

        <Link
          href="/categories/create"
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#176B45] px-4 text-sm font-medium text-white shadow-sm transition-all duration-200 hover:bg-[#104B34] hover:shadow-md active:scale-[0.98]"
        >
          <Plus className="size-4" />
          নতুন ক্যাটাগরি
        </Link>
      </div>
    </div>
  );
}
