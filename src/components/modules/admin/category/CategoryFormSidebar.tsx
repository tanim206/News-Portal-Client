"use client";

import {
  FolderOpen,
  Link2,
  CheckCircle2,
  Lightbulb,
  Globe,
  FileText,
  Sparkles,
} from "lucide-react";

export function CategoryFormSidebar() {
  const guidelines = [
    "সংক্ষিপ্ত ও অর্থবহ ক্যাটাগরির নাম নির্বাচন করুন।",
    "সহজ ও পাঠযোগ্য URL স্লাগ ব্যবহার করুন।",
    "একই নামে একাধিক ক্যাটাগরি তৈরি করা থেকে বিরত থাকুন।",
    "পুরো নিউজ পোর্টালে ক্যাটাগরির নামের ধারাবাহিকতা বজায় রাখুন।",
  ];

  return (
    <aside className="space-y-5">
      {/* Guidelines */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-3 border-b border-slate-100 bg-gradient-to-r from-[#176B45]/[0.06] to-[#F5B82E]/[0.08] px-5 py-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#176B45]/10 text-[#176B45]">
            <Lightbulb className="size-5" />
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-800">
              ক্যাটাগরি তৈরির নির্দেশনা
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              ক্যাটাগরি তৈরির কিছু প্রয়োজনীয় পরামর্শ
            </p>
          </div>
        </div>

        <div className="space-y-4 p-5">
          {guidelines.map((tip, index) => (
            <div key={index} className="flex items-start gap-2.5">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#176B45]" />
              <p className="text-sm leading-6 text-slate-600">{tip}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Slug Example */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#176B45]/10 text-[#176B45]">
            <Link2 className="size-5" />
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-800">
              URL স্লাগের উদাহরণ
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              ক্যাটাগরির URL যেভাবে কাজ করে
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-[#176B45]/10 bg-[#176B45]/[0.04] p-3.5">
          <p className="mb-2 text-xs font-medium text-slate-500">উদাহরণ URL</p>

          <p className="break-all rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-mono text-sm font-semibold text-[#176B45]">
            /category/technology
          </p>
        </div>

        <p className="mt-3 text-xs leading-6 text-slate-500">
          প্রতিটি ক্যাটাগরির জন্য একটি সহজে পাঠযোগ্য URL তৈরি হয়। স্লাগে ছোট
          হাতের ইংরেজি অক্ষর ব্যবহার করুন এবং একাধিক শব্দের মাঝে হাইফেন (-) দিন।
        </p>
      </div>

      {/* Publishing Info */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#176B45]/10 text-[#176B45]">
            <Globe className="size-5" />
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-800">
              প্রকাশনা সংক্রান্ত তথ্য
            </h3>
            <p className="mt-1 text-xs text-slate-500">ক্যাটাগরির দৃশ্যমানতা</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#176B45]/10">
              <CheckCircle2 className="size-4 text-[#176B45]" />
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-700">
                সক্রিয় (Active)
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                ওয়েবসাইটের ভিজিটররা এই ক্যাটাগরি দেখতে পারবেন এবং প্রকাশনার কাজে
                এটি ব্যবহার করা যাবে।
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-slate-100">
              <FileText className="size-4 text-slate-500" />
            </div>

            <div>
              <p className="text-sm font-semibold text-slate-700">
                নিষ্ক্রিয় (Inactive)
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                এই ক্যাটাগরি ওয়েবসাইটের পাবলিক ক্যাটাগরি তালিকায় দেখানো হবে না।
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Card */}
      <div className="relative overflow-hidden rounded-xl border border-[#176B45]/15 bg-gradient-to-br from-[#176B45]/[0.07] via-white to-[#F5B82E]/[0.12] p-5">
        <div className="absolute -right-7 -top-7 size-24 rounded-full bg-[#F5B82E]/15 blur-2xl" />

        <div className="relative flex items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#176B45] text-white shadow-sm">
            <FolderOpen className="size-5" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="text-sm font-bold text-slate-800">নিউজ পোর্টাল</p>
              <Sparkles className="size-3.5 text-[#D69B12]" />
            </div>

            <p className="mt-1 text-xs text-slate-500">ক্যাটাগরি ব্যবস্থাপনা</p>
          </div>
        </div>

        <div className="relative mt-4 h-1 w-full overflow-hidden rounded-full bg-[#176B45]/10">
          <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#176B45] to-[#F5B82E]" />
        </div>

        <p className="relative mt-3 text-[11px] leading-5 text-slate-500">
          সুশৃঙ্খল ক্যাটাগরি ব্যবস্থাপনার মাধ্যমে সংবাদগুলো সহজে খুঁজে পাওয়ার
          উপযোগী করে তুলুন।
        </p>
      </div>
    </aside>
  );
}
