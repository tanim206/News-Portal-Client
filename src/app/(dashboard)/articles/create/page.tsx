import Link from "next/link";
import { ArrowLeft, FilePlus2 } from "lucide-react";

import ArticleForm from "@/components/modules/admin/article/article-form";

export default function CreateArticlePage() {
  return (
    <div className="min-h-full bg-[#F6F8F6] p-4 md:p-6 lg:p-8">
      <div className="mx-auto max-w-[1600px] space-y-6">
        <div className="overflow-hidden rounded-2xl border border-[#176B45]/10 bg-white shadow-sm">
          <div className="border-b border-gray-100 bg-gradient-to-r from-[#104B34] to-[#176B45] px-5 py-6 text-white sm:px-7">
            <Link
              href="/articles"
              className="mb-5 inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-xs font-medium text-white/90 transition hover:bg-white/20"
            >
              <ArrowLeft className="h-4 w-4" />
              সংবাদ তালিকায় ফিরে যান
            </Link>

            <div className="flex items-start gap-3">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/15">
                <FilePlus2 className="h-5 w-5 text-[#F5C542]" />
              </div>

              <div>
                <p className="text-xs font-semibold tracking-wide text-[#F5C542]">
                  সম্পাদকীয় ব্যবস্থাপনা
                </p>

                <h1 className="mt-1 text-xl font-bold sm:text-2xl">
                  নতুন সংবাদ তৈরি করুন
                </h1>

                <p className="mt-1 max-w-2xl text-sm leading-6 text-white/75">
                  শিরোনাম, সংবাদ বিবরণ, ছবি ও প্রকাশনা-সংক্রান্ত তথ্য যোগ করে
                  নতুন সংবাদ তৈরি করুন।
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 px-5 py-3 text-xs text-gray-500 sm:px-7">
            <span className="size-2 rounded-full bg-[#176B45]" />
            <span>সংবাদের তথ্য সঠিকভাবে পূরণ করুন</span>
            <span className="text-gray-300">•</span>
            <span>
              <span className="text-red-500">*</span> চিহ্নিত ঘরগুলো আবশ্যক
            </span>
          </div>
        </div>

        <ArticleForm mode="create" />
      </div>
    </div>
  );
}
