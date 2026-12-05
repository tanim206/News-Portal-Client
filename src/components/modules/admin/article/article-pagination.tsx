"use client";

interface ArticlePaginationProps {
  page: number;
  totalPages: number;
  total: number;
  limit: number;
  onPageChange: (page: number) => void;
}

export default function ArticlePagination({
  page,
  totalPages,
  total,
  onPageChange,
}: ArticlePaginationProps) {
  if (total === 0 || totalPages <= 1) return null;

  const safeTotalPages = Math.max(totalPages, 1);
  const formatNumber = (value: number) => value.toLocaleString("bn-BD");

  const getPageNumbers = () => {
    const pages: (number | "ellipsis")[] = [];

    if (safeTotalPages <= 7) {
      for (let i = 1; i <= safeTotalPages; i += 1) {
        pages.push(i);
      }
      return pages;
    }

    pages.push(1);

    const start = Math.max(2, page - 2);
    const end = Math.min(safeTotalPages - 1, page + 2);

    if (start > 2) {
      pages.push("ellipsis");
    }

    for (let i = start; i <= end; i += 1) {
      pages.push(i);
    }

    if (end < safeTotalPages - 1) {
      pages.push("ellipsis");
    }

    pages.push(safeTotalPages);
    return pages;
  };

  return (
    <nav
      aria-label="Pagination"
      className="mt-6 flex flex-wrap items-center justify-center gap-1.5 border-t border-gray-100 px-3 py-5 sm:gap-2"
    >
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="mr-1 inline-flex h-9 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 text-xs font-semibold text-gray-600 transition-all duration-200 hover:border-[#176B45] hover:bg-[#176B45]/5 hover:text-[#176B45] disabled:cursor-not-allowed disabled:opacity-40 sm:h-10 sm:px-4 sm:text-sm"
      >
        <span className="text-base">‹</span>
        <span>পূর্ববর্তী</span>
      </button>

      {getPageNumbers().map((item, idx) =>
        item === "ellipsis" ? (
          <span
            key={`ellipsis-${idx}`}
            className="inline-flex h-9 w-7 items-center justify-center text-sm font-medium text-gray-400 sm:h-10"
          >
            ...
          </span>
        ) : (
          <button
            key={item}
            type="button"
            aria-current={page === item ? "page" : undefined}
            onClick={() => onPageChange(item)}
            className={`inline-flex h-9 min-w-9 items-center justify-center rounded-lg border px-2.5 text-xs font-bold transition-all duration-200 sm:h-10 sm:min-w-10 sm:px-3 sm:text-sm ${
              page === item
                ? "border-[#176B45] bg-[#176B45] text-white shadow-sm shadow-[#176B45]/20"
                : "border-gray-200 bg-white text-gray-600 hover:border-[#176B45]/40 hover:bg-[#176B45]/5 hover:text-[#176B45]"
            }`}
          >
            {formatNumber(item)}
          </button>
        ),
      )}

      <button
        type="button"
        disabled={page >= safeTotalPages}
        onClick={() => onPageChange(page + 1)}
        className="ml-1 inline-flex h-9 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3 text-xs font-semibold text-gray-600 transition-all duration-200 hover:border-[#176B45] hover:bg-[#176B45]/5 hover:text-[#176B45] disabled:cursor-not-allowed disabled:opacity-40 sm:h-10 sm:px-4 sm:text-sm"
      >
        <span>পরবর্তী</span>
        <span className="text-base">›</span>
      </button>
    </nav>
  );
}
