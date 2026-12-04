"use client";

import Link from "next/link";
import { Plus, Search, X } from "lucide-react";

import { Input } from "@/components/ui/input";

interface CategoryHeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  // onAdd: () => void;
}

export function CategoryHeader({
  search,
  onSearchChange,
  // onAdd,
}: CategoryHeaderProps) {
  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
      <div className="space-y-1">
        <h1 className="text-xl font-semibold tracking-tight">
          ক্যাটাগরি ম্যানেজার
        </h1>

        <p className="text-sm text-muted-foreground">
          আপনার সংবাদ ক্যাটাগরিগুলো পরিচালনা ও গুছিয়ে রাখুন।
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="ক্যাটাগরি খুঁজুন..."
            className="h-10 pl-9 pr-9"
          />

          {search && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="অনুসন্ধান মুছুন"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        <Link
          href="/categories/create"
          className="flex h-10 shrink-0 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-white transition hover:opacity-95"
        >
          <Plus className="mr-2 size-4" />
          নতুন ক্যাটাগরি যোগ করুন
        </Link>
      </div>
    </div>
  );
}
