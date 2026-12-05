"use client";

import { useState } from "react";
import { FolderOpen, CalendarDays, Clock3, Layers3 } from "lucide-react";

import { Badge } from "@/components/ui/badge";

import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Skeleton } from "@/components/ui/skeleton";

import { DeleteCategoryAlert } from "./DeleteCategoryAlert";
import { CategoryActions } from "./CategoryActions";

import { useToggleCategoryStatus } from "@/hooks/category.hook";

import type { ICategory } from "@/types";

interface CategoryTableProps {
  categories: ICategory[];
  loading: boolean;
}

function toBanglaNumber(value: number | string | undefined | null): string {
  const num = Number(value ?? 0);

  if (Number.isNaN(num)) return "০";

  return new Intl.NumberFormat("bn-BD", {
    useGrouping: false,
  }).format(num);
}

function formatBanglaDate(date: Date): string {
  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat("bn-BD", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

function formatBanglaTime(date: Date): string {
  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat("bn-BD", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}

export function CategoryTable({ categories, loading }: CategoryTableProps) {
  const [selectedCategory, setSelectedCategory] = useState<ICategory | null>(
    null,
  );

  const [deleteOpen, setDeleteOpen] = useState(false);

  const {
    mutate: toggleStatus,
    variables: statusVariables,
    isPending: statusPending,
  } = useToggleCategoryStatus();

  const handleStatusToggle = (category: ICategory) => {
    toggleStatus({
      categoryId: category.categoryId,
      isActive: !category.isActive,
    });
  };

  const openDeleteDialog = (category: ICategory) => {
    setSelectedCategory(category);
    setDeleteOpen(true);
  };

  if (loading) {
    return (
      <div className="overflow-hidden rounded-xl border border-[#E7ECE8] bg-white p-4">
        <div className="space-y-4">
          <Skeleton className="h-9 w-full rounded-lg" />

          {[...Array(5)].map((_, index) => (
            <Skeleton key={index} className="h-14 w-full rounded-lg" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="overflow-hidden rounded-lg border border-[#E7ECE8] bg-white">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-b border-[#176B45]/10 bg-[#F1F7F3] hover:bg-[#F1F7F3]">
                <TableCell
                  header
                  className="min-w-56 border-0 px-5 py-3.5 text-xs font-semibold text-[#315B43]"
                >
                  বিভাগ
                </TableCell>

                <TableCell
                  header
                  className="min-w-36 border-0 px-4 py-3.5 text-xs font-semibold text-[#315B43]"
                >
                  স্লাগ
                </TableCell>

                <TableCell
                  header
                  className="border-0 px-4 py-3.5 text-center text-xs font-semibold text-[#315B43]"
                >
                  সংবাদ সংখ্যা
                </TableCell>

                <TableCell
                  header
                  className="border-0 px-4 py-3.5 text-xs font-semibold text-[#315B43]"
                >
                  স্ট্যাটাস
                </TableCell>

                <TableCell
                  header
                  className="min-w-44 border-0 px-4 py-3.5 text-xs font-semibold text-[#315B43]"
                >
                  তৈরির সময়
                </TableCell>

                <TableCell
                  header
                  className="border-0 px-5 py-3.5 text-right text-xs font-semibold text-[#315B43]"
                >
                  কার্যক্রম
                </TableCell>
              </TableRow>
            </TableHeader>

            <TableBody>
              {categories.map((category) => {
                const isUpdatingThisCategory =
                  statusPending &&
                  statusVariables?.categoryId === category.categoryId;

                const createdAt = new Date(category.createdAt);

                const formattedDate = formatBanglaDate(createdAt);
                const formattedTime = formatBanglaTime(createdAt);

                return (
                  <TableRow
                    key={category.categoryId}
                    className="border-b border-[#EEF2EF] transition-colors duration-200 hover:bg-[#F5F9F6]"
                  >
                    {/* Category */}
                    <TableCell className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-[#176B45]/10 bg-[#EAF3ED] text-[#176B45] transition-colors duration-200">
                          <FolderOpen className="size-4" />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#26372D]">
                            {category.name}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    {/* Slug */}
                    <TableCell className="px-4 py-3.5">
                      <code className="rounded-md bg-[#F3F6F4] px-2.5 py-1.5 text-xs text-[#64736A]">
                        {category.slug}
                      </code>
                    </TableCell>

                    {/* Articles */}
                    <TableCell className="px-4 py-3.5 text-center">
                      <Badge
                        variant="secondary"
                        className="gap-1.5 rounded-md border border-[#176B45]/10 bg-[#F0F6F2] px-2.5 py-1 text-xs font-medium text-[#176B45]"
                      >
                        <Layers3 className="size-3.5" />
                        {toBanglaNumber(category._count?.articles)}
                      </Badge>
                    </TableCell>

                    {/* Status */}
                    <TableCell className="px-4 py-3.5">
                      <Badge
                        variant="outline"
                        className={
                          category.isActive
                            ? "gap-1.5 rounded-full border-[#B9DDC5] bg-[#EFF8F1] px-2.5 py-1 text-xs font-medium text-[#267346]"
                            : "gap-1.5 rounded-full border-[#E5E7E5] bg-[#F5F6F5] px-2.5 py-1 text-xs font-medium text-[#7A847D]"
                        }
                      >
                        <span
                          className={`size-1.5 rounded-full ${
                            category.isActive ? "bg-[#25865B]" : "bg-[#9AA39C]"
                          }`}
                        />

                        {category.isActive ? "সক্রিয়" : "নিষ্ক্রিয়"}
                      </Badge>
                    </TableCell>

                    {/* Created date and time */}
                    <TableCell className="whitespace-nowrap px-4 py-3.5">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 text-xs font-medium text-[#46574C]">
                          <CalendarDays className="size-3.5 shrink-0 text-[#176B45]" />
                          <span>{formattedDate}</span>
                        </div>

                        <div className="flex items-center gap-1.5 text-[11px] text-[#89938C]">
                          <Clock3 className="size-3 shrink-0" />
                          <span>{formattedTime}</span>
                        </div>
                      </div>
                    </TableCell>

                    {/* Actions */}
                    <TableCell className="px-5 py-3.5 text-right">
                      <div className="flex justify-end">
                        <CategoryActions
                          category={category}
                          isUpdating={isUpdatingThisCategory}
                          onToggleStatus={handleStatusToggle}
                          onDelete={openDeleteDialog}
                        />
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}

              {/* Empty state */}
              {categories.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6} className="h-56">
                    <div className="flex flex-col items-center justify-center gap-3 text-center">
                      <div className="flex size-12 items-center justify-center rounded-xl border border-[#176B45]/10 bg-[#EAF3ED]">
                        <FolderOpen className="size-6 text-[#176B45]" />
                      </div>

                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-[#35483B]">
                          কোনো বিভাগ পাওয়া যায়নি
                        </p>

                        <p className="text-xs text-muted-foreground">
                          শুরু করতে একটি নতুন বিভাগ তৈরি করুন।
                        </p>
                      </div>
                    </div>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Table footer */}
        <div className="flex items-center justify-between border-t border-[#E9EEEA] bg-[#FAFCFA] px-5 py-3">
          <p className="text-xs text-[#78857C]">
            মোট{" "}
            <span className="font-semibold text-[#176B45]">
              {toBanglaNumber(categories.length)}
            </span>{" "}
            টি বিভাগ দেখানো হচ্ছে
          </p>

          <p className="text-[11px] font-medium text-[#A0AAA3]">
            বিভাগ ব্যবস্থাপনা
          </p>
        </div>
      </div>

      <DeleteCategoryAlert
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        category={selectedCategory}
      />
    </>
  );
}
