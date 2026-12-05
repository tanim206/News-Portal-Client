"use client";

import Link from "next/link";
import { useForm } from "@tanstack/react-form";
import {
  ArrowLeft,
  Plus,
  Save,
  Info,
  Eye,
  Link2,
  FolderPlus,
} from "lucide-react";

import { useCreateCategory } from "@/hooks/category.hook";
import { createCategorySchema } from "@/validation/category.validation";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";

import { CategoryFormSidebar } from "@/components/modules/admin/category/CategoryFormSidebar";

const categoriesPath = "/categories";

function getFieldError(errors: unknown[]) {
  return errors
    .map((error) =>
      typeof error === "string"
        ? error
        : (error as { message?: string })?.message,
    )
    .filter(Boolean)
    .join(", ");
}

export default function CreateCategoryPage() {
  const { mutate: create, isPending } = useCreateCategory();

  const form = useForm({
    defaultValues: {
      name: "",
      slug: "",
      isActive: true,
    },

    validators: {
      onSubmit: createCategorySchema,
    },

    onSubmit: ({ value }) => {
      create({
        name: value.name.trim(),
        slug: value.slug.trim().toLowerCase(),
        isActive: value.isActive,
      });
    },
  });

  return (
    <main className="min-h-[calc(100vh-4rem)] w-full bg-slate-50/60 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto w-full space-y-7">
        {/* Page Header */}
        <div className="overflow-hidden rounded-2xl border border-[#DCE7DF] bg-white shadow-sm">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#104B34] via-[#145C40] to-[#176B45] px-6 py-6 sm:px-8 sm:py-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              {/* Heading Content */}
              <div className="flex min-w-0 items-start gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-[#F5B82E]">
                  <FolderPlus className="size-5" />
                </div>

                <div className="min-w-0">
                  <p className="mb-1 text-xs font-semibold tracking-wide text-[#F5B82E]">
                    কনটেন্ট ম্যানেজমেন্ট
                  </p>

                  <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                    নতুন ক্যাটাগরি তৈরি করুন
                  </h1>

                  <p className="mt-2 max-w-xl text-xs leading-6 text-white/75 sm:text-sm">
                    আপনার নিউজ আর্টিকেলগুলো সুন্দরভাবে সাজাতে নতুন ক্যাটাগরি
                    যুক্ত করুন এবং কনটেন্ট ব্যবস্থাপনাকে আরও সহজ করুন।
                  </p>
                </div>
              </div>

              {/* Back Button */}
              <Link
                href={categoriesPath}
                className="inline-flex h-10 shrink-0 items-center justify-center gap-2 self-start rounded-lg border border-white/20 bg-white/10 px-4 text-sm font-medium text-white transition-colors hover:bg-white/20 sm:self-center"
              >
                <ArrowLeft className="size-4" />
                ক্যাটাগরি তালিকায় ফিরে যান
              </Link>
            </div>
          </div>

          {/* Bottom Information Bar */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E8EEE9] bg-white px-6 py-3 sm:px-8">
            <div className="flex items-center gap-2 text-xs text-[#68766D]">
              <span className="size-2 rounded-full bg-[#176B45]" />
              ক্যাটাগরির সঠিক নাম প্রদান করুন
            </div>

            <div className="flex items-center gap-2 text-xs text-[#68766D]">
              <span className="size-2 rounded-full bg-[#F5B82E]" />
              সহজ ও অর্থবহ URL স্লাগ ব্যবহার করুন
            </div>
          </div>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(280px,3fr)]">
          {/* Left: Form */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              event.stopPropagation();
              form.handleSubmit();
            }}
            className="min-w-0 overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
          >
            {/* Form Header */}
            <div className="flex items-center gap-3 border-b border-slate-100 bg-gradient-to-r from-[#176B45]/[0.06] via-white to-[#F5B82E]/[0.08] px-5 py-5 sm:px-7">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#176B45] text-white shadow-sm">
                <Plus className="size-5" />
              </div>

              <div className="min-w-0">
                <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                  ক্যাটাগরি তথ্য
                </h2>
                <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                  ক্যাটাগরির নাম, URL এবং প্রকাশের অবস্থা নির্ধারণ করুন।
                </p>
              </div>
            </div>

            <div className="space-y-7 p-5 sm:p-7 lg:p-8">
              {/* Category Name */}
              <form.Field name="name">
                {(field) => {
                  const invalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;

                  return (
                    <div className="space-y-3">
                      <Label
                        htmlFor={field.name}
                        className="text-sm font-semibold text-slate-800"
                      >
                        ক্যাটাগরির নাম
                        <span className="ml-1 text-red-500">*</span>
                      </Label>

                      <Input
                        id={field.name}
                        value={field.state.value}
                        onChange={(event) =>
                          field.handleChange(event.target.value)
                        }
                        onBlur={field.handleBlur}
                        placeholder="ক্যাটাগরির নাম লিখুন..."
                        aria-invalid={invalid}
                        disabled={isPending}
                        className="h-12 w-full rounded-lg border-slate-200 bg-white px-4 text-sm text-slate-800 shadow-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus-visible:border-[#176B45] focus-visible:ring-4 focus-visible:ring-[#176B45]/10"
                      />

                      {invalid && (
                        <p className="text-xs font-medium text-red-500">
                          {getFieldError(field.state.meta.errors)}
                        </p>
                      )}

                      <p className="flex items-center gap-1.5 text-xs text-slate-400">
                        <Info className="size-3.5" />
                        সহজে বোঝা যায় এমন একটি ক্যাটাগরির নাম লিখুন।
                      </p>
                    </div>
                  );
                }}
              </form.Field>

              {/* Category Slug */}
              <form.Field name="slug">
                {(field) => {
                  const invalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;

                  return (
                    <div className="space-y-3">
                      <Label
                        htmlFor={field.name}
                        className="flex items-center gap-2 text-sm font-semibold text-slate-800"
                      >
                        <Link2 className="size-4 text-[#176B45]" />
                        ক্যাটাগরি স্লাগ (Slug)
                        <span className="text-red-500">*</span>
                      </Label>

                      <Input
                        id={field.name}
                        value={field.state.value}
                        onChange={(event) =>
                          field.handleChange(event.target.value)
                        }
                        onBlur={field.handleBlur}
                        placeholder="enter-category-slug"
                        aria-invalid={invalid}
                        disabled={isPending}
                        className="h-12 w-full rounded-lg border-slate-200 bg-white px-4 text-sm text-slate-800 shadow-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus-visible:border-[#176B45] focus-visible:ring-4 focus-visible:ring-[#176B45]/10"
                      />

                      {invalid && (
                        <p className="text-xs font-medium text-red-500">
                          {getFieldError(field.state.meta.errors)}
                        </p>
                      )}

                      <div className="rounded-lg border border-[#F5B82E]/25 bg-[#F5B82E]/[0.07] p-3">
                        <p className="text-xs leading-5 text-slate-600">
                          স্লাগে শুধুমাত্র ছোট হাতের ইংরেজি অক্ষর, সংখ্যা এবং
                          হাইফেন (-) ব্যবহার করুন।
                        </p>
                        <p className="mt-1 text-[11px] text-slate-400">
                          Example: national-news, sports, technology
                        </p>
                      </div>
                    </div>
                  );
                }}
              </form.Field>

              <Separator className="bg-slate-100" />

              {/* Visibility */}
              <div className="space-y-3">
                <div>
                  <Label className="text-sm font-semibold text-slate-800">
                    ক্যাটাগরির দৃশ্যমানতা
                  </Label>
                  <p className="mt-1 text-xs text-slate-500">
                    ক্যাটাগরিটি ওয়েবসাইটে দেখানো হবে কি না তা নির্ধারণ করুন।
                  </p>
                </div>

                <form.Field name="isActive">
                  {(field) => (
                    <label className="group flex w-full cursor-pointer items-center gap-4 rounded-xl border border-slate-200 bg-slate-50/60 p-4 transition-all hover:border-[#176B45]/40 hover:bg-[#176B45]/[0.03]">
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#176B45]/10 text-[#176B45] transition-colors group-hover:bg-[#176B45] group-hover:text-white">
                        <Eye className="size-5" />
                      </div>

                      <div className="min-w-0 flex-1 space-y-1">
                        <span className="block text-sm font-semibold text-slate-800">
                          সক্রিয় ক্যাটাগরি
                        </span>
                        <span className="block text-xs leading-5 text-slate-500">
                          সক্রিয় রাখলে ভিজিটররা ওয়েবসাইটে এই ক্যাটাগরি দেখতে
                          পাবেন।
                        </span>
                      </div>

                      <input
                        type="checkbox"
                        checked={field.state.value}
                        onChange={(event) =>
                          field.handleChange(event.target.checked)
                        }
                        disabled={isPending}
                        className="size-5 shrink-0 cursor-pointer accent-[#176B45]"
                      />
                    </label>
                  )}
                </form.Field>
              </div>

              {/* Information */}
              <div className="flex items-start gap-3 rounded-xl border border-[#F5B82E]/30 bg-[#F5B82E]/[0.07] p-4">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#F5B82E]/20 text-[#9A6B00]">
                  <Info className="size-4" />
                </div>

                <div className="space-y-1">
                  <p className="text-sm font-semibold text-slate-800">
                    গুরুত্বপূর্ণ তথ্য
                  </p>
                  <p className="text-xs leading-6 text-slate-600">
                    ক্যাটাগরি স্লাগ ওয়েবসাইটের URL তৈরিতে ব্যবহার করা হবে।
                    ক্যাটাগরি তৈরি করার আগে নাম ও স্লাগ সঠিকভাবে যাচাই করে নিন।
                  </p>
                </div>
              </div>

              <Separator className="bg-slate-100" />

              {/* Actions */}
              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <Link
                  href={categoriesPath}
                  aria-disabled={isPending}
                  className={`inline-flex h-11 items-center justify-center rounded-lg border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-600 transition-all hover:border-slate-300 hover:bg-slate-50 ${
                    isPending ? "pointer-events-none opacity-50" : ""
                  }`}
                >
                  বাতিল করুন
                </Link>

                <Button
                  type="submit"
                  disabled={isPending}
                  className="h-11 min-w-44 rounded-lg bg-[#176B45] px-6 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#104B34] hover:shadow-md disabled:opacity-60"
                >
                  {isPending ? (
                    <>
                      <Spinner className="mr-2 size-4" />
                      তৈরি হচ্ছে...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 size-4" />
                      ক্যাটাগরি তৈরি করুন
                    </>
                  )}
                </Button>
              </div>
            </div>
          </form>

          {/* Right: Sidebar */}
          <div className="min-w-0">
            <CategoryFormSidebar />
          </div>
        </div>
      </div>
    </main>
  );
}
