"use client";

import { ShieldAlert, ArrowLeft, LockKeyhole } from "lucide-react";
import Link from "next/link";

export default function AccessDenied() {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#092E20] via-[#0D3826] to-[#103F2B] px-4 py-10">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -left-32 -top-32 size-80 rounded-full bg-red-500/[0.06] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 size-96 rounded-full bg-lime-400/[0.05] blur-3xl" />

      {/* Main Card */}
      <div className="relative w-full max-w-md rounded-2xl border border-white/[0.10] bg-white/[0.045] p-7 text-center shadow-[0_20px_70px_rgba(0,0,0,0.25)] backdrop-blur-xl sm:p-9">
        {/* Icon */}
        <div className="relative mx-auto mb-6 flex size-20 items-center justify-center rounded-2xl border border-red-400/20 bg-red-500/10">
          <div className="absolute inset-0 rounded-2xl bg-red-500/[0.05] blur-xl" />
          <ShieldAlert className="relative size-10 text-red-400" />
        </div>

        {/* Content */}
        <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
          প্রবেশাধিকার নেই
        </h1>

        <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-[#B7CBBE]">
          দুঃখিত! এই পেজটি দেখার জন্য আপনার প্রয়োজনীয় অনুমতি নেই। প্রয়োজনে
          অ্যাডমিনের সাথে যোগাযোগ করুন।
        </p>

        {/* Divider */}
        <div className="my-7 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        {/* Home Button */}
        <Link
          href="/"
          className="
            group inline-flex h-11 w-full items-center justify-center gap-2
            rounded-xl bg-[#F5B82E] px-5
            text-sm font-semibold text-[#173B27]
            shadow-lg shadow-[#F5B82E]/10
            transition-all duration-200
            hover:-translate-y-0.5 hover:bg-[#FFD166]
            hover:shadow-[#F5B82E]/20
            active:translate-y-0
          "
        >
          <ArrowLeft className="size-4 transition-transform duration-200 group-hover:-translate-x-1" />
          হোম পেজে ফিরে যান
        </Link>

        {/* Footer */}
        <p className="mt-6 text-[11px] text-[#8EAD9B]">
          আপনার অ্যাকাউন্টের নিরাপত্তা নিশ্চিত করতে এই পেজটি সুরক্ষিত।
        </p>
      </div>
    </div>
  );
}
