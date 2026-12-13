"use client";

import {
  Search,
  Upload,
  Image as ImageIcon,
  Video,
  Images,
  HardDrive,
  LayoutGrid,
  List,
  Trash2,
  X,
  Copy,
  Download,
  Check,
  ChevronRight,
  FileImage,
  RefreshCw,
  RotateCcw,
  ArrowUpRight,
  Plus,
  FolderOpen,
} from "lucide-react";
import { useMemo, useRef, useState } from "react";
import type { MediaItem } from "@/api/media.api";
import {
  useDeleteMedia,
  useGetMedia,
  useGetMediaStats,
  useUpdateMedia,
  useUploadMedia,
} from "@/hooks/media.hook";

const prettySize = (size: number) =>
  size < 1024 * 1024
    ? `${(size / 1024).toFixed(0)} KB`
    : `${(size / 1024 / 1024).toFixed(1)} MB`;

const dateFormat = (date: string) =>
  new Date(date).toLocaleDateString("bn-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export default function MediaGalleryPage() {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [sort, setSort] = useState("newest");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [page, setPage] = useState(1);
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [selected, setSelected] = useState<string[]>([]);
  const [preview, setPreview] = useState<MediaItem | null>(null);
  const [uploadError, setUploadError] = useState("");
  const [metadata, setMetadata] = useState({
    altText: "",
    caption: "",
    description: "",
  });

  const fileRef = useRef<HTMLInputElement>(null);

  const params = useMemo(
    () => ({
      search: search || undefined,
      type: type || undefined,
      sort,
      page,
      limit: 24,
      from: from || undefined,
      to: to || undefined,
    }),
    [search, type, sort, page, from, to],
  );

  const query = useGetMedia(params);
  const stats = useGetMediaStats();
  const upload = useUploadMedia();
  const remove = useDeleteMedia();
  const update = useUpdateMedia();

  const media = query.data?.data ?? [];
  const meta = query.data?.meta;

  const addFiles = async (files: FileList | null) => {
    if (!files?.length) return;

    setUploadError("");

    const accepted = Array.from(files).filter(
      (file) =>
        /^(image\/(jpeg|png|webp|avif|gif)|video\/(mp4|webm))$/.test(
          file.type,
        ) && file.size <= 100 * 1024 * 1024,
    );

    if (accepted.length !== files.length) {
      setUploadError("সমর্থিত ফরম্যাটের সর্বোচ্চ ১০০ MB ফাইল নির্বাচন করুন।");
    }

    if (accepted.length) {
      upload.mutate(accepted, {
        onError: (error) =>
          setUploadError(
            error instanceof Error ? error.message : "আপলোড ব্যর্থ হয়েছে।",
          ),
      });
    }
  };

  const toggle = (id: string) => {
    setSelected((items) =>
      items.includes(id) ? items.filter((item) => item !== id) : [...items, id],
    );
  };

  const openPreview = (item: MediaItem) => {
    setPreview(item);
    setMetadata({
      altText: item.altText ?? "",
      caption: item.caption ?? "",
      description: item.description ?? "",
    });
  };

  const categories = [
    {
      label: "সব মিডিয়া",
      value: "",
      icon: Images,
      count: stats.data?.data.total,
    },
    {
      label: "ছবি",
      value: "image",
      icon: ImageIcon,
      count: stats.data?.data.images,
    },
    {
      label: "ভিডিও",
      value: "video",
      icon: Video,
      count: stats.data?.data.videos,
    },
  ];

  const gridClass =
    layout === "grid"
      ? "grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5"
      : "flex flex-col gap-2";

  return (
    <main className="min-h-screen w-full bg-[#F8F9F7] text-[#20251F]">
      {/* Header */}

      <header className="overflow-hidden rounded-[20px] border border-[#DCE5DE] bg-white shadow-sm">
        {/* Main Header */}
        <div className="bg-gradient-to-r from-[#104B35] via-[#155F43] to-[#176B4B] px-5 py-7 text-white sm:px-8">
          <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-center">
            {/* Title */}
            <div className="flex items-start gap-3.5">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#F6C84A]">
                <FolderOpen size={21} strokeWidth={1.8} />
              </div>

              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#F3C94B]">
                  কনটেন্ট ম্যানেজমেন্ট
                </p>

                <h1 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
                  মিডিয়া লাইব্রেরি
                </h1>

                <p className="mt-2 max-w-xl text-xs leading-6 text-white/70 sm:text-sm">
                  আপনার নিউজ পোর্টালের সকল ছবি ও ভিডিও সহজভাবে পরিচালনা এবং
                  প্রয়োজন অনুযায়ী সাজিয়ে রাখুন।
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative min-w-0 flex-1 sm:w-64 sm:flex-none">
                <Search
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#89958D]"
                />

                <input
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setPage(1);
                  }}
                  placeholder="মিডিয়া খুঁজুন..."
                  className="h-10 w-full rounded-xl border border-white/20 bg-white px-10 text-xs text-[#26362C] outline-none placeholder:text-[#929B94] focus:ring-2 focus:ring-[#F4C542]/50"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setType("");
                  setSort("newest");
                  setFrom("");
                  setTo("");
                  setPage(1);
                  setSelected([]);
                }}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-3 text-xs font-semibold text-white transition hover:bg-white/20"
              >
                <RotateCcw size={15} />
                রিসেট
              </button>

              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                disabled={upload.isPending}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-[#F5C43D] px-4 text-xs font-bold text-[#493B12] shadow-sm transition hover:bg-[#FFD45A] disabled:opacity-60"
              >
                <Plus size={16} />
                {upload.isPending ? "আপলোড হচ্ছে..." : "নতুন মিডিয়া"}
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>

          {/* Hidden Upload Input */}
          <input
            ref={fileRef}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,image/avif,image/gif,video/mp4,video/webm"
            className="hidden"
            onChange={(event) => {
              void addFiles(event.target.files);
              event.currentTarget.value = "";
            }}
          />
        </div>

        {/* Bottom Information Strip */}
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 bg-white px-6 py-3">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#21734B]" />
            <span className="text-[11px] text-[#78837A]">
              আপনার সকল ছবি ও ভিডিও পরিচালনা করুন
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#F2C13D]" />
            <span className="text-[11px] text-[#78837A]">
              সহজেই মিডিয়া আপলোড ও প্রয়োজনীয় তথ্য সম্পাদনা করুন
            </span>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-6 px-4 py-6 sm:px-7 lg:grid-cols-[210px_minmax(0,1fr)] lg:gap-8 lg:px-9">
        {/* Sidebar */}
        <aside className="space-y-7">
          <div>
            <p className="mb-3 px-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#A0A9A1]">
              লাইব্রেরি
            </p>

            <div className="flex gap-2 overflow-x-auto lg:flex-col">
              {categories.map((category) => {
                const Icon = category.icon;
                const active = type === category.value;

                return (
                  <button
                    key={category.value}
                    type="button"
                    onClick={() => {
                      setType(category.value);
                      setPage(1);
                    }}
                    className={`flex min-w-fit items-center justify-between gap-3 rounded-xl px-3 py-3 text-left text-sm transition ${
                      active
                        ? "bg-[#E9F1E9] font-semibold text-[#226B46]"
                        : "text-[#737D75] hover:bg-white hover:text-[#20251F]"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={17} />
                      {category.label}
                    </span>

                    <span className="text-xs tabular-nums opacity-70">
                      {category.count ?? "—"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="hidden border-t border-[#E6EAE5] pt-6 lg:block">
            <p className="mb-3 px-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#A0A9A1]">
              স্টোরেজ
            </p>

            <div className="rounded-2xl border border-[#E8ECE7] bg-white p-4">
              <div className="flex items-center justify-between">
                <HardDrive size={17} className="text-[#718078]" />
                <span className="text-[11px] text-[#89918A]">ব্যবহৃত</span>
              </div>

              <p className="mt-4 text-xl font-bold tracking-tight">
                {prettySize(Number(stats.data?.data.storageUsed ?? 0))}
              </p>

              <p className="mt-1 text-xs text-[#98A198]">মোট স্টোরেজ ব্যবহার</p>
            </div>
          </div>

          <div className="hidden rounded-2xl bg-[#EAF0E8] p-4 lg:block">
            <div className="flex size-9 items-center justify-center rounded-xl bg-white text-[#39744D]">
              <FileImage size={18} />
            </div>
            <p className="mt-3 text-sm font-bold text-[#34543A]">
              মিডিয়া ম্যানেজমেন্ট
            </p>
            <p className="mt-1 text-xs leading-5 text-[#728474]">
              এখানে সংরক্ষিত ছবি ও ভিডিও আপনার কনটেন্ট তৈরিতে ব্যবহার করুন।
            </p>
          </div>
        </aside>

        {/* Main Workspace */}
        <section className="min-w-0 space-y-5">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              {
                label: "মোট মিডিয়া",
                value: stats.data?.data.total,
              },
              {
                label: "ছবি",
                value: stats.data?.data.images,
              },
              {
                label: "ভিডিও",
                value: stats.data?.data.videos,
              },
              {
                label: "স্টোরেজ",
                value: prettySize(Number(stats.data?.data.storageUsed ?? 0)),
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-[#E8ECE7] bg-white px-4 py-4"
              >
                <p className="text-xs text-[#929C93]">{item.label}</p>
                <p className="mt-2 text-xl font-bold tracking-tight text-[#28352B]">
                  {item.value ?? "—"}
                </p>
              </div>
            ))}
          </div>

          {uploadError && (
            <div className="flex items-center justify-between rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-700">
              {uploadError}
              <button
                type="button"
                onClick={() => setUploadError("")}
                aria-label="বন্ধ করুন"
              >
                <X size={16} />
              </button>
            </div>
          )}

          {upload.isPending && (
            <div className="h-1 overflow-hidden rounded-full bg-[#E5EBE5]">
              <div className="h-full w-2/3 animate-pulse rounded-full bg-[#32845A]" />
            </div>
          )}

          {/* Toolbar */}
          <div className="flex flex-col gap-3 border-b border-[#E6EAE5] pb-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-bold">সকল ফাইল</h2>
                <p className="mt-1 text-xs text-[#969F97]">
                  আপনার মিডিয়া সংগ্রহ ব্রাউজ করুন।
                </p>
              </div>

              <div className="flex items-center gap-1 rounded-xl border border-[#E5E9E4] bg-white p-1">
                <button
                  type="button"
                  onClick={() => setLayout("grid")}
                  aria-label="গ্রিড ভিউ"
                  className={`flex size-8 items-center justify-center rounded-lg ${
                    layout === "grid"
                      ? "bg-[#EAF1E9] text-[#276A45]"
                      : "text-[#89928A]"
                  }`}
                >
                  <LayoutGrid size={16} />
                </button>

                <button
                  type="button"
                  onClick={() => setLayout("list")}
                  aria-label="লিস্ট ভিউ"
                  className={`flex size-8 items-center justify-center rounded-lg ${
                    layout === "list"
                      ? "bg-[#EAF1E9] text-[#276A45]"
                      : "text-[#89928A]"
                  }`}
                >
                  <List size={17} />
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <div className="relative min-w-[180px] flex-1">
                <Search
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A0A9A1]"
                />
                <input
                  value={search}
                  onChange={(event) => {
                    setSearch(event.target.value);
                    setPage(1);
                  }}
                  placeholder="মিডিয়া খুঁজুন..."
                  className="h-10 w-full rounded-xl border border-[#E5E9E4] bg-white pl-9 pr-3 text-sm outline-none transition focus:border-[#639273]"
                />
              </div>

              <input
                type="date"
                aria-label="শুরুর তারিখ"
                value={from}
                onChange={(event) => {
                  setFrom(event.target.value);
                  setPage(1);
                }}
                className="h-10 rounded-xl border border-[#E5E9E4] bg-white px-3 text-xs text-[#69746B] outline-none"
              />

              <input
                type="date"
                aria-label="শেষ তারিখ"
                value={to}
                onChange={(event) => {
                  setTo(event.target.value);
                  setPage(1);
                }}
                className="h-10 rounded-xl border border-[#E5E9E4] bg-white px-3 text-xs text-[#69746B] outline-none"
              />

              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="h-10 rounded-xl border border-[#E5E9E4] bg-white px-3 text-xs text-[#69746B] outline-none"
              >
                <option value="newest">সর্বশেষ আপলোড</option>
                <option value="oldest">পুরোনো আপলোড</option>
                <option value="filename">ফাইলের নাম</option>
                <option value="size">ফাইলের আকার</option>
              </select>
            </div>

            {selected.length > 0 && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#EAF1E9] px-4 py-3">
                <span className="text-sm font-semibold text-[#326747]">
                  {selected.length}টি ফাইল নির্বাচিত
                </span>

                <button
                  type="button"
                  onClick={() =>
                    window.confirm(
                      `নির্বাচিত ${selected.length}টি ফাইল মুছে ফেলবেন?`,
                    ) &&
                    remove.mutate(selected, {
                      onSuccess: () => setSelected([]),
                    })
                  }
                  disabled={remove.isPending}
                  className="flex items-center gap-2 rounded-lg bg-red-600 px-3 py-2 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                >
                  <Trash2 size={14} />
                  মুছে ফেলুন
                </button>
              </div>
            )}
          </div>

          {/* Gallery */}
          {query.isLoading ? (
            <div className={gridClass}>
              {Array.from({ length: 10 }, (_, index) => (
                <div
                  key={index}
                  className={`overflow-hidden rounded-xl border border-[#E8ECE7] bg-white ${
                    layout === "list" ? "flex items-center gap-3 p-2" : ""
                  }`}
                >
                  <div
                    className={`animate-pulse bg-[#EDF0EC] ${
                      layout === "grid"
                        ? "aspect-[4/3] w-full"
                        : "size-20 shrink-0 rounded-lg"
                    }`}
                  />
                  <div className="min-w-0 flex-1 space-y-2 p-3">
                    <div className="h-3 w-3/4 animate-pulse rounded bg-[#EDF0EC]" />
                    <div className="h-2.5 w-1/2 animate-pulse rounded bg-[#EDF0EC]" />
                  </div>
                </div>
              ))}
            </div>
          ) : query.isError ? (
            <div className="rounded-2xl border border-red-100 bg-white p-12 text-center">
              <p className="font-semibold text-red-700">
                মিডিয়া লোড করা যায়নি।
              </p>
              <button
                type="button"
                onClick={() => void query.refetch()}
                className="mt-3 text-sm font-semibold text-[#276A45]"
              >
                আবার চেষ্টা করুন
              </button>
            </div>
          ) : media.length === 0 ? (
            <div className="flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#DCE3DC] bg-white p-8 text-center">
              <div className="flex size-16 items-center justify-center rounded-2xl bg-[#EEF3ED] text-[#50805D]">
                <Images size={28} />
              </div>
              <h3 className="mt-5 text-base font-bold">
                কোনো মিডিয়া পাওয়া যায়নি
              </h3>
              <p className="mt-2 max-w-sm text-sm leading-6 text-[#929B93]">
                নতুন ছবি বা ভিডিও আপলোড করুন অথবা অনুসন্ধানের ফিল্টার পরিবর্তন
                করুন।
              </p>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="mt-5 rounded-xl bg-[#25372B] px-5 py-2.5 text-sm font-semibold text-white"
              >
                মিডিয়া আপলোড করুন
              </button>
            </div>
          ) : (
            <div className={gridClass}>
              {media.map((item) => (
                <article
                  key={item.id}
                  className={`group relative min-w-0 overflow-hidden rounded-xl border border-[#E7EBE6] bg-white transition hover:border-[#C7D9C9] hover:shadow-md ${
                    layout === "list" ? "flex items-center gap-3 p-2" : ""
                  }`}
                >
                  <div
                    className={`relative overflow-hidden bg-[#EFF1ED] ${
                      layout === "grid"
                        ? "aspect-[4/3] w-full"
                        : "size-20 shrink-0 rounded-lg sm:size-24"
                    }`}
                  >
                    {item.mediaType === "image" ? (
                      <img
                        src={item.url}
                        alt={item.altText || item.originalName}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="relative h-full w-full">
                        <video
                          src={item.url}
                          muted
                          preload="metadata"
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/10">
                          <span className="flex size-9 items-center justify-center rounded-full bg-white/90 text-[#315C40]">
                            <Video size={17} />
                          </span>
                        </div>
                      </div>
                    )}

                    <input
                      type="checkbox"
                      aria-label={`নির্বাচন করুন: ${item.originalName}`}
                      checked={selected.includes(item.id)}
                      onChange={() => toggle(item.id)}
                      className="absolute left-2.5 top-2.5 size-4 cursor-pointer rounded accent-[#276A45]"
                    />

                    <button
                      type="button"
                      onClick={() => openPreview(item)}
                      className="absolute bottom-2 right-2 rounded-lg bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-[#354238] opacity-0 shadow transition hover:bg-white group-hover:opacity-100"
                    >
                      বিস্তারিত
                    </button>
                  </div>

                  <div
                    className={`min-w-0 ${
                      layout === "grid" ? "p-3" : "flex-1 py-2 pr-2"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => openPreview(item)}
                      className="block w-full truncate text-left text-xs font-semibold text-[#39433B] hover:text-[#276A45]"
                      title={item.originalName}
                    >
                      {item.originalName}
                    </button>

                    <div className="mt-2 flex flex-wrap items-center gap-2 text-[10px] text-[#9AA39B]">
                      <span>{prettySize(item.size)}</span>
                      <span>·</span>
                      <span>{dateFormat(item.createdAt)}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Pagination */}
          {meta && meta.totalPages > 1 && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6EAE5] pt-5">
              <p className="text-xs text-[#929B93]">
                মোট {meta.total}টি ফাইল · {page}/{meta.totalPages} পৃষ্ঠা
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((p) => p - 1)}
                  className="rounded-lg border border-[#E5E9E4] bg-white px-3 py-2 text-xs font-semibold disabled:opacity-40"
                >
                  আগের পৃষ্ঠা
                </button>

                <button
                  type="button"
                  disabled={page >= meta.totalPages}
                  onClick={() => setPage((p) => p + 1)}
                  className="flex items-center gap-1 rounded-lg border border-[#E5E9E4] bg-white px-3 py-2 text-xs font-semibold disabled:opacity-40"
                >
                  পরের পৃষ্ঠা
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          )}
        </section>
      </div>

      {/* Details Panel */}
      {preview && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#17221A]/45 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="মিডিয়ার বিস্তারিত"
        >
          <section className="flex h-full w-full max-w-[480px] flex-col overflow-y-auto bg-white shadow-2xl">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E9ECE7] bg-white px-5 py-4">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#96A096]">
                  Media Details
                </p>
                <h2 className="mt-1 text-base font-bold">মিডিয়ার বিস্তারিত</h2>
              </div>

              <button
                type="button"
                onClick={() => setPreview(null)}
                aria-label="বন্ধ করুন"
                className="flex size-9 items-center justify-center rounded-xl bg-[#F1F3F0] text-[#657066]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-6 p-5">
              <div className="overflow-hidden rounded-2xl bg-[#F1F3F0]">
                {preview.mediaType === "image" ? (
                  <img
                    src={preview.url}
                    alt={preview.altText || preview.originalName}
                    className="max-h-[330px] w-full object-contain"
                  />
                ) : (
                  <video
                    src={preview.url}
                    controls
                    className="max-h-[330px] w-full"
                  />
                )}
              </div>

              <div>
                <h3 className="break-all text-sm font-bold text-[#303A32]">
                  {preview.originalName}
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {[
                    ["ফাইলের ধরন", preview.mimeType],
                    ["ফাইলের আকার", prettySize(preview.size)],
                    [
                      "ছবির মাত্রা",
                      preview.width
                        ? `${preview.width} × ${preview.height}`
                        : "উপলব্ধ নয়",
                    ],
                    ["আর্টিকেলে ব্যবহার", `${preview._count?.articles ?? 0}টি`],
                    ["আপলোডের তারিখ", dateFormat(preview.createdAt)],
                  ].map(([label, value]) => (
                    <div key={label} className="rounded-xl bg-[#F7F8F6] p-3">
                      <p className="text-[10px] text-[#99A299]">{label}</p>
                      <p className="mt-1 break-all text-xs font-semibold text-[#414B43]">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#E9ECE7] pt-5">
                <h3 className="mb-4 text-sm font-bold">
                  মিডিয়ার তথ্য সম্পাদনা
                </h3>

                <div className="space-y-4">
                  <label className="block text-xs font-semibold text-[#667067]">
                    অল্ট টেক্সট
                    <input
                      value={metadata.altText}
                      onChange={(e) =>
                        setMetadata({ ...metadata, altText: e.target.value })
                      }
                      className="mt-2 h-10 w-full rounded-xl border border-[#E5E9E4] px-3 text-sm font-normal outline-none focus:border-[#639273]"
                      placeholder="ছবির বিকল্প বর্ণনা"
                    />
                  </label>

                  <label className="block text-xs font-semibold text-[#667067]">
                    ক্যাপশন
                    <input
                      value={metadata.caption}
                      onChange={(e) =>
                        setMetadata({ ...metadata, caption: e.target.value })
                      }
                      className="mt-2 h-10 w-full rounded-xl border border-[#E5E9E4] px-3 text-sm font-normal outline-none focus:border-[#639273]"
                      placeholder="মিডিয়ার ক্যাপশন"
                    />
                  </label>

                  <label className="block text-xs font-semibold text-[#667067]">
                    বিবরণ
                    <textarea
                      rows={3}
                      value={metadata.description}
                      onChange={(e) =>
                        setMetadata({
                          ...metadata,
                          description: e.target.value,
                        })
                      }
                      className="mt-2 w-full rounded-xl border border-[#E5E9E4] p-3 text-sm font-normal outline-none focus:border-[#639273]"
                      placeholder="মিডিয়া সম্পর্কে লিখুন..."
                    />
                  </label>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-[#E9ECE7] pt-5">
                <button
                  type="button"
                  onClick={() =>
                    void navigator.clipboard.writeText(preview.url)
                  }
                  className="flex h-10 items-center gap-2 rounded-xl border border-[#E5E9E4] px-3 text-xs font-semibold text-[#59645B]"
                >
                  <Copy size={14} />
                  URL কপি
                </button>

                <a
                  href={preview.url}
                  download
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 items-center gap-2 rounded-xl border border-[#E5E9E4] px-3 text-xs font-semibold text-[#59645B]"
                >
                  <Download size={14} />
                  ডাউনলোড
                </a>

                <button
                  type="button"
                  disabled={remove.isPending}
                  onClick={() =>
                    window.confirm("এই মিডিয়াটি মুছে ফেলবেন?") &&
                    remove.mutate([preview.id], {
                      onSuccess: () => setPreview(null),
                    })
                  }
                  className="flex h-10 items-center gap-2 rounded-xl bg-red-50 px-3 text-xs font-semibold text-red-600 disabled:opacity-50"
                >
                  <Trash2 size={14} />
                  মুছে ফেলুন
                </button>
              </div>

              <button
                type="button"
                disabled={update.isPending}
                onClick={() =>
                  update.mutate(
                    {
                      id: preview.id,
                      data: {
                        altText: metadata.altText || null,
                        caption: metadata.caption || null,
                        description: metadata.description || null,
                        tags: preview.tags,
                      },
                    },
                    {
                      onSuccess: () => void query.refetch(),
                    },
                  )
                }
                className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#26372B] text-sm font-bold text-white transition hover:bg-[#3A5040] disabled:opacity-50"
              >
                <Check size={16} />
                {update.isPending
                  ? "সংরক্ষণ হচ্ছে..."
                  : "পরিবর্তন সংরক্ষণ করুন"}
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
