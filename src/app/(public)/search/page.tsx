"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";

import { useGetAllPublishedArticles } from "@/hooks/article.hook";

import ArticleGrid from "@/components/modules/public/article/article-grid";
import ArticlePagination from "@/components/modules/admin/article/article-pagination";

export default function SearchPage() {
  const [term, setTerm] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const isActive = query.trim().length > 0;

  const { data, isLoading } = useGetAllPublishedArticles(
    { page, limit: 12, search: query.trim(), sortBy: "latest" },
    isActive,
  );

  const articles = data?.articles ?? [];
  const meta = data?.meta;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setQuery(term.trim());
    setPage(1);
  };

  const handleReset = () => {
    setTerm("");
    setQuery("");
    setPage(1);
  };

  return (
    <div className="space-y-7 py-2">
      {/* HEADER */}
      <div className="border-b pb-5">
        <p className="text-sm font-semibold text-[#176B45]">SEARCH</p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900">সংবাদ খুঁজুন</h1>

        <p className="mt-2 text-sm text-gray-500">
          শিরোনাম, বিষয়বস্তু বা ট্যাগ লিখে প্রকাশিত সংবাদ খুঁজে নিন।
        </p>
      </div>

      {/* SEARCH FORM */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 sm:flex-row"
        role="search"
      >
        <div className="relative flex-1">
          <Search
            size={18}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="search"
            value={term}
            onChange={(event) => setTerm(event.target.value)}
            placeholder="যেমন: নির্বাচন, ক্রিকেট, ঢাকা..."
            aria-label="সংবাদ খুঁজুন"
            className="h-12 w-full rounded-lg border border-gray-200 bg-white pl-11 pr-4 text-sm outline-none transition focus:border-[#176B45] focus:ring-2 focus:ring-[#176B45]/20"
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            className="h-12 flex-1 rounded-lg bg-[#176B45] px-7 text-sm font-bold text-white transition hover:bg-[#104B34] sm:flex-none"
          >
            খুঁজুন
          </button>

          {isActive && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex h-12 items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-4 text-sm font-semibold text-gray-600 transition hover:border-gray-300"
            >
              <X size={15} />
              মুছুন
            </button>
          )}
        </div>
      </form>

      {/* RESULTS */}
      {!isActive ? (
        <div className="border border-dashed border-gray-300 bg-white py-16 text-center">
          <h2 className="text-lg font-bold text-gray-800">
            কী খুঁজছেন তা লিখুন
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            খোঁজার শব্দ লিখে "খুঁজুন" চাপুন — প্রকাশিত সকল সংবাদের মধ্যে
            খুঁজে দেখানো হবে।
          </p>
        </div>
      ) : isLoading && articles.length === 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="h-64 animate-pulse bg-gray-100" />
          ))}
        </div>
      ) : articles.length === 0 ? (
        <div className="border border-gray-200 bg-white py-16 text-center">
          <h2 className="text-lg font-bold text-gray-800">
            "{query}" এর জন্য কোনো সংবাদ পাওয়া যায়নি।
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            অন্য শব্দ দিয়ে চেষ্টা করুন অথবা{" "}
            <Link
              href="/latest"
              className="font-semibold text-[#176B45] underline"
            >
              সর্বশেষ সংবাদ
            </Link>{" "}
            দেখুন।
          </p>
        </div>
      ) : (
        <>
          <p className="text-sm text-gray-500">
            <span className="font-bold text-gray-800">{query}</span> এর জন্য{" "}
            {meta?.total ?? articles.length} টি সংবাদ পাওয়া গেছে।
          </p>

          <ArticleGrid articles={articles} isLoading={isLoading} />

          {meta && meta.totalPages > 1 && (
            <ArticlePagination
              page={meta.page}
              totalPages={meta.totalPages}
              total={meta.total}
              limit={meta.limit}
              onPageChange={setPage}
            />
          )}
        </>
      )}
    </div>
  );
}
