"use client";

import Link from "next/link";
import {
  Plus,
  Search,
  X,
  RotateCcw,
  FolderOpen,
  ArrowUpRight,
} from "lucide-react";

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
    <div className="overflow-hidden rounded-2xl border border-[#DCE7DF] bg-white shadow-sm">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#104B34] via-[#145C40] to-[#176B45] px-6 py-6 sm:px-8 sm:py-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Heading Content */}
          <div className="flex items-start gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-[#F5B82E]">
              <FolderOpen className="size-5" />
            </div>

            <div className="min-w-0">
              <p className="mb-1 text-xs font-semibold tracking-wide text-[#F5B82E]">
                কনটেন্ট ম্যানেজমেন্ট
              </p>

              <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                সংবাদ ক্যাটাগরিসমূহ
              </h1>

              <p className="mt-2 max-w-xl text-xs leading-6 text-white/75 sm:text-sm">
                আপনার সংবাদ ক্যাটাগরিগুলো পরিচালনা করুন এবং সংবাদগুলো
                সুশৃঙ্খলভাবে সাজিয়ে রাখুন।
              </p>
            </div>
          </div>

          {/* Search & Actions */}
          <div className="flex w-full flex-col gap-2 sm:flex-row lg:w-auto lg:shrink-0">
            {/* Search */}
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#68766D]" />

              <Input
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="ক্যাটাগরি খুঁজুন..."
                className="h-10 rounded-lg border-white/20 bg-white pl-9 pr-9 text-sm text-[#26352D] placeholder:text-[#87938B] focus-visible:border-[#F5B82E] focus-visible:bg-white focus-visible:ring-0"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => onSearchChange("")}
                  aria-label="অনুসন্ধান মুছুন"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#68766D] transition-colors hover:text-[#176B45]"
                >
                  <X className="size-4" />
                </button>
              )}
            </div>

            {/* Reset */}
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3.5 text-sm font-medium text-white transition-colors hover:bg-white/20"
            >
              <RotateCcw className="size-4" />
              রিসেট
            </button>

            {/* Create Category */}
            <Link
              href="/categories/create"
              className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-lg bg-[#F5B82E] px-4 text-sm font-semibold text-[#173B2A] transition-colors hover:bg-[#E8AA1D]"
            >
              <Plus className="size-4" />
              নতুন ক্যাটাগরি
              <ArrowUpRight className="size-4 opacity-80" />
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Information Bar */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E8EEE9] bg-white px-6 py-3 sm:px-8">
        <div className="flex items-center gap-2 text-xs text-[#68766D]">
          <span className="size-2 rounded-full bg-[#176B45]" />
          ক্যাটাগরিগুলো সুশৃঙ্খলভাবে পরিচালনা করুন
        </div>

        <div className="flex items-center gap-2 text-xs text-[#68766D]">
          <span className="size-2 rounded-full bg-[#F5B82E]" />
          সহজেই ক্যাটাগরি খুঁজুন ও তৈরি করুন
        </div>
      </div>
    </div>
  );
}
