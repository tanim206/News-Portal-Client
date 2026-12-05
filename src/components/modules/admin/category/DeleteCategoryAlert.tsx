"use client";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

import type { ICategory } from "@/types";
import { useDeleteCategory } from "@/hooks/category.hook";

import { AlertTriangle, Trash2, X, FolderOpen } from "lucide-react";

interface DeleteCategoryAlertProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  category: ICategory | null;
}

export function DeleteCategoryAlert({
  open,
  onOpenChange,
  category,
}: DeleteCategoryAlertProps) {
  const { mutate: deleteCategory, isPending } = useDeleteCategory();

  if (!category) return null;

  const articleCount = category._count?.articles ?? 0;
  const hasArticles = articleCount > 0;

  const handleDelete = () => {
    if (hasArticles || isPending) return;

    deleteCategory(category.categoryId, {
      onSuccess: () => {
        onOpenChange(false);
      },
    });
  };

  const handleOpenChange = (nextOpen: boolean) => {
    if (isPending) return;
    onOpenChange(nextOpen);
  };

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogContent className="max-w-[440px] overflow-hidden rounded-2xl border border-[#E5ECE7] bg-white p-0 shadow-2xl shadow-[#173D28]/10">
        {/* Header */}
        <div className="relative border-b border-[#EDF1EE] px-6 pb-5 pt-6">
          <button
            type="button"
            onClick={() => handleOpenChange(false)}
            disabled={isPending}
            aria-label="ডায়ালগ বন্ধ করুন"
            className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-lg text-[#87938B] transition-colors hover:bg-[#F0F5F1] hover:text-[#176B45] disabled:pointer-events-none disabled:opacity-50"
          >
            <X className="size-4" />
          </button>

          <div
            className={`mb-4 flex size-12 items-center justify-center rounded-xl ${
              hasArticles
                ? "bg-[#FFF5E8] text-[#C18432]"
                : "bg-red-50 text-red-500"
            }`}
          >
            <AlertTriangle className="size-5" strokeWidth={1.8} />
          </div>

          <AlertDialogTitle className="text-lg font-bold text-[#20372A]">
            ক্যাটাগরি মুছে ফেলুন
          </AlertDialogTitle>

          <AlertDialogDescription className="mt-2 pr-5 text-sm leading-6 text-[#7A877E]">
            আপনি কি নিশ্চিত যে এই ক্যাটাগরিটি মুছে ফেলতে চান? এই কাজটি পরবর্তীতে
            ফিরিয়ে আনা যাবে না।
          </AlertDialogDescription>
        </div>

        {/* Category Information */}
        <div className="px-6 pt-5">
          <div className="rounded-xl border border-[#E5ECE7] bg-[#F8FAF8] p-4">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-[#87938B]">
              নির্বাচিত ক্যাটাগরি
            </p>

            <div className="flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#E8F3EC] text-[#176B45]">
                <FolderOpen className="size-5" />
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#26372D]">
                  {category.name}
                </p>

                <p className="mt-1 truncate text-xs text-[#89958D]">
                  Slug: {category.slug}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Article Warning */}
        {hasArticles && (
          <div className="mx-6 mt-4 flex gap-3 rounded-xl border border-[#F0D9B5] bg-[#FFFAF1] p-4">
            <AlertTriangle className="mt-0.5 size-4 shrink-0 text-[#C18432]" />

            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#9A641F]">
                এই ক্যাটাগরিতে সংবাদ রয়েছে
              </p>

              <p className="text-xs leading-6 text-[#987B54]">
                এই ক্যাটাগরিতে {articleCount}টি সংবাদ রয়েছে। সংবাদগুলো সরানো বা
                মুছে ফেলার আগে ক্যাটাগরিটি Delete করা যাবে না। চাইলে পরিবর্তে
                এটি নিষ্ক্রিয় করতে পারেন।
              </p>
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="mt-5 flex flex-col-reverse gap-2 border-t border-[#EDF1EE] bg-[#FAFCFA] px-6 py-4 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={() => handleOpenChange(false)}
            disabled={isPending}
            className="h-10 rounded-lg border-[#DFE7E1] bg-white px-4 text-sm font-medium text-[#536359] transition-colors hover:border-[#176B45]/30 hover:bg-[#F0F6F2] hover:text-[#176B45]"
          >
            বাতিল করুন
          </Button>

          <Button
            type="button"
            onClick={handleDelete}
            disabled={isPending || hasArticles}
            className="h-10 rounded-lg bg-red-600 px-4 text-sm font-medium text-white transition-all hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isPending ? (
              <>
                <Spinner className="mr-2 size-4" />
                মুছে ফেলা হচ্ছে...
              </>
            ) : (
              <>
                <Trash2 className="mr-2 size-4" />
                মুছে ফেলুন
              </>
            )}
          </Button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
