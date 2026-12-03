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
      className="mt-8 flex flex-wrap items-center justify-center gap-1 py-4"
    >
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="mr-2 inline-flex h-10 items-center px-2.5 text-sm font-medium text-gray-700 transition-colors hover:text-[#176B45] disabled:cursor-not-allowed disabled:opacity-40"
      >
        « পূর্ববর্তী
      </button>

      {getPageNumbers().map((item, idx) =>
        item === "ellipsis" ? (
          <span
            key={`ellipsis-${idx}`}
            className="inline-flex h-10 w-9 items-center justify-center text-sm text-gray-400"
          >
            ...
          </span>
        ) : (
          <button
            key={item}
            type="button"
            aria-current={page === item ? "page" : undefined}
            onClick={() => onPageChange(item)}
            className={`inline-flex h-10 min-w-10 items-center justify-center border px-3 text-sm font-bold transition-colors ${
              page === item
                ? "border-[#176B45] bg-[#176B45] text-white"
                : "border-gray-200 bg-white text-gray-800 hover:border-gray-300 hover:bg-gray-50"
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
        className="ml-2 inline-flex h-10 items-center px-2.5 text-sm font-medium text-gray-700 transition-colors hover:text-[#176B45] disabled:cursor-not-allowed disabled:opacity-40"
      >
        পরবর্তী »
      </button>
    </nav>
  );
}
