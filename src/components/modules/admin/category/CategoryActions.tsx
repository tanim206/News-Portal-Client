"use client";

import { useRouter } from "next/navigation";
import { MoreHorizontal, Pencil, Power, Trash2, Loader2 } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import type { ICategory } from "@/types";
import { useGetMe } from "@/hooks";

interface CategoryActionsProps {
  category: ICategory;
  isUpdating: boolean;
  onToggleStatus: (category: ICategory) => void;
  onDelete: (category: ICategory) => void;
}

export function CategoryActions({
  category,
  isUpdating,
  onToggleStatus,
  onDelete,
}: CategoryActionsProps) {
  const router = useRouter();

  // Only SUPER_ADMIN can delete categories (ADMIN gets 403 from API).
  const { data: meData } = useGetMe();
  const canDelete = meData?.data?.role === "SUPER_ADMIN";

  const handleEdit = () => {
    router.push(`/categories/edit/${category.categoryId}`);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        type="button"
        aria-label={`${category.name} এর কার্যক্রম`}
        className="inline-flex size-8 items-center justify-center rounded-lg border border-transparent text-[#78877D] transition-all duration-200 hover:border-[#176B45]/15 hover:bg-[#EAF3ED] hover:text-[#176B45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B45]/30 data-[state=open]:border-[#176B45]/20 data-[state=open]:bg-[#EAF3ED] data-[state=open]:text-[#176B45]"
      >
        <MoreHorizontal className="size-5" />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={6}
        className="w-48 rounded-xl border border-[#E5ECE7] bg-white p-1.5 shadow-lg shadow-[#173D28]/10"
      >
        <DropdownMenuItem
          onClick={handleEdit}
          className="cursor-pointer gap-2 rounded-lg px-2.5 py-2 text-sm text-[#435449] transition-colors focus:bg-[#EAF3ED] focus:text-[#176B45]"
        >
          <Pencil className="size-4 text-[#176B45]" />
          ক্যাটাগরি এডিট
        </DropdownMenuItem>

        <DropdownMenuItem
          onClick={() => onToggleStatus(category)}
          disabled={isUpdating}
          className="cursor-pointer gap-2 rounded-lg px-2.5 py-2 text-sm text-[#435449] transition-colors focus:bg-[#EAF3ED] focus:text-[#176B45]"
        >
          {isUpdating ? (
            <Loader2 className="size-4 animate-spin text-[#176B45]" />
          ) : (
            <Power className="size-4 text-[#176B45]" />
          )}

          {isUpdating
            ? "আপডেট হচ্ছে..."
            : category.isActive
              ? "নিষ্ক্রিয় করুন"
              : "সক্রিয় করুন"}
        </DropdownMenuItem>

        {canDelete && (
          <>
            <DropdownMenuSeparator className="my-1.5 bg-[#EDF1EE]" />

            <DropdownMenuItem
              onClick={() => onDelete(category)}
              className="cursor-pointer gap-2 rounded-lg px-2.5 py-2 text-sm text-red-600 transition-colors focus:bg-red-50 focus:text-red-600"
            >
              <Trash2 className="size-4" />
              ক্যাটাগরি ডিলিট
            </DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
