"use client";

import { use, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronRight, Home, MapPin, SlidersHorizontal } from "lucide-react";

import { useGetAllPublishedArticles } from "@/hooks/article.hook";
import ArticleGrid from "@/components/modules/public/article/article-grid";
import ArticlePagination from "@/components/modules/admin/article/article-pagination";
import {
  findDistrict,
  findDivision,
  getAllDivisions,
  formatLocationUrl,
} from "@/lib/locations";

interface LocationPageProps {
  params: Promise<{
    location?: string[];
  }>;
  searchParams: Promise<{
    division?: string;
    district?: string;
  }>;
}

export default function BangladeshLocationPage({
  params,
  searchParams,
}: LocationPageProps) {
  const router = useRouter();
  const resolvedParams = use(params);
  const resolvedSearchParams = use(searchParams);

  const [page, setPage] = useState(1);
  const limit = 12;

  // Resolve location from path segments or query params
  const { divisionObj, districtObj, divisionSlug, districtSlug } =
    useMemo(() => {
      const locSegments = resolvedParams.location ?? [];
      const rawDivision = locSegments[0] || resolvedSearchParams.division;
      const rawDistrict = locSegments[1] || resolvedSearchParams.district;

      const div = findDivision(rawDivision);
      const dist = div ? findDistrict(div, rawDistrict) : undefined;

      return {
        divisionObj: div,
        districtObj: dist,
        divisionSlug: locSegments[0] || (div ? div.name.toLowerCase() : ""),
        districtSlug: locSegments[1] || (dist ? dist.name.toLowerCase() : ""),
      };
    }, [resolvedParams.location, resolvedSearchParams]);

  // Fetch articles from backend API with location filters
  const { data, isLoading } = useGetAllPublishedArticles({
    page,
    limit,
    division: divisionObj?.name,
    district: districtObj?.name,
  });

  const articles = data?.articles ?? [];
  const meta = data?.meta;
  const allDivisions = getAllDivisions();

  // Page title and subtitle
  const pageTitle = districtObj
    ? `${districtObj.nameBn} জেলার সংবাদ`
    : divisionObj
      ? `${divisionObj.nameBn} বিভাগের সংবাদ`
      : "সারাদেশের সর্বশেষ সংবাদ";

  const pageSubtitle = districtObj
    ? `${divisionObj?.nameBn} বিভাগের অধীন ${districtObj.nameBn} জেলার সকল গুরুত্বপূর্ণ খবর ও প্রতিবেদন পড়ুন।`
    : divisionObj
      ? `${divisionObj.nameBn} বিভাগের আওতাধীন জেলাসমূহের সকল তাজা খবর ও ঘটনাপ্রবাহ পড়ুন।`
      : "বাংলাদেশের সকল বিভাগ ও জেলাসমূহের আঞ্চলিক ও স্থানীয় সংবাদের বিস্তারিত সংকলন।";

  return (
    <div className="space-y-6">
      {/* BREADCRUMB */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs text-gray-500"
      >
        <Link
          href="/"
          className="flex items-center gap-1 hover:text-[#176B45]"
        >
          <Home size={14} />
          <span>প্রচ্ছদ</span>
        </Link>
        <ChevronRight size={13} className="text-gray-400" />
        <Link
          href="/bangladesh"
          className={
            !divisionObj
              ? "font-bold text-[#176B45]"
              : "hover:text-[#176B45]"
          }
        >
          বাংলাদেশ
        </Link>

        {divisionObj && (
          <>
            <ChevronRight size={13} className="text-gray-400" />
            <Link
              href={formatLocationUrl(divisionObj.name)}
              className={
                !districtObj
                  ? "font-bold text-[#176B45]"
                  : "hover:text-[#176B45]"
              }
            >
              {divisionObj.nameBn} বিভাগ
            </Link>
          </>
        )}

        {districtObj && (
          <>
            <ChevronRight size={13} className="text-gray-400" />
            <span className="font-bold text-[#176B45]">
              {districtObj.nameBn} জেলা
            </span>
          </>
        )}
      </nav>

      {/* HEADER SECTION */}
      <div className="border-b-2 border-[#176B45] pb-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="flex size-7 items-center justify-center rounded-md bg-[#176B45]/10 text-[#176B45]">
                <MapPin size={17} />
              </span>
              <p className="text-xs font-bold uppercase tracking-wider text-[#176B45]">
                আঞ্চলিক সংবাদ
              </p>
            </div>
            <h1 className="mt-2 text-2xl font-bold text-gray-900 md:text-3xl">
              {pageTitle}
            </h1>
          </div>

          <div className="text-right">
            <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
              মোট সংবাদ: {meta?.total ?? articles.length}
            </span>
          </div>
        </div>

        <p className="mt-2 text-sm text-gray-600">{pageSubtitle}</p>
      </div>

      {/* LOCATION QUICK SELECTOR / PILLS */}
      <div className="space-y-3 rounded-xl border border-gray-200 bg-white p-4 shadow-2xs">
        {divisionObj ? (
          <div>
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-xs font-bold text-gray-700">
                {divisionObj.nameBn} বিভাগের জেলাসমূহ:
              </span>
              <Link
                href="/bangladesh"
                className="text-xs font-semibold text-[#176B45] hover:underline"
              >
                সব বিভাগ দেখুন
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href={formatLocationUrl(divisionObj.name)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  !districtObj
                    ? "bg-[#176B45] text-white shadow-2xs"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                সকল {divisionObj.nameBn}
              </Link>

              {divisionObj.districts.map((dist) => {
                const isSelected = districtObj?.id === dist.id;
                return (
                  <Link
                    key={dist.id}
                    href={formatLocationUrl(divisionObj.name, dist.name)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                      isSelected
                        ? "bg-[#176B45] text-white shadow-2xs"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {dist.nameBn}
                  </Link>
                );
              })}
            </div>
          </div>
        ) : (
          <div>
            <div className="mb-2.5 flex items-center gap-2 text-xs font-bold text-gray-700">
              <SlidersHorizontal size={14} className="text-[#176B45]" />
              <span>বিভাগ অনুযায়ী সংবাদ বেছে নিন:</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/bangladesh"
                className="rounded-lg bg-[#176B45] px-3.5 py-1.5 text-xs font-semibold text-white shadow-2xs"
              >
                সারাদেশ
              </Link>

              {allDivisions.map((div) => (
                <Link
                  key={div.id}
                  href={formatLocationUrl(div.name)}
                  className="rounded-lg bg-gray-100 px-3.5 py-1.5 text-xs font-semibold text-gray-700 transition hover:bg-gray-200 hover:text-[#176B45]"
                >
                  {div.nameBn}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ARTICLES GRID */}
      <div>
        <ArticleGrid articles={articles} isLoading={isLoading} />
      </div>

      {/* PAGINATION */}
      {meta && meta.totalPages > 1 && (
        <div className="mt-8 pt-4">
          <ArticlePagination
            page={meta.page}
            totalPages={meta.totalPages}
            total={meta.total}
            limit={meta.limit}
            onPageChange={setPage}
          />
        </div>
      )}
    </div>
  );
}
