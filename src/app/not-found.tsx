import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center overflow-hidden bg-[#f8f8f6] px-5 py-12">
      <div className="w-full max-w-5xl">
        {/* উপরের অংশ */}
        <div className="flex items-center justify-between border-b border-gray-200 pb-5">
          <Link
            href="/"
            className="text-sm font-black tracking-widest text-gray-900"
          >
            সংবাদ<span className="text-primary">।</span>
          </Link>

          <span className="text-xs font-semibold text-gray-400">
            ত্রুটি / ৪০৪
          </span>
        </div>

        {/* মূল অংশ */}
        <div className="grid items-center gap-10 py-16 md:grid-cols-[1.2fr_0.8fr] md:py-24">
          <div>
            <p className="mb-5 flex items-center gap-2 text-xs font-bold tracking-wider text-primary">
              <span className="size-2 rounded-full bg-primary" />
              পৃষ্ঠাটি পাওয়া যায়নি
            </p>

            <h1 className="text-[clamp(100px,20vw,220px)] font-black leading-[0.75] tracking-[-0.09em] text-gray-900">
              ৪০৪<span className="text-primary">।</span>
            </h1>

            <h2 className="mt-12 max-w-md text-2xl font-bold leading-snug tracking-tight text-gray-900 sm:text-4xl">
              দুঃখিত! আপনি ভুল ঠিকানায় চলে এসেছেন।
            </h2>

            <p className="mt-4 text-sm text-gray-500">
              আপনি যে পৃষ্ঠাটি খুঁজছেন, সেটি এখানে নেই।
            </p>

            <Link
              href="/"
              className="group mt-9 inline-flex h-12 items-center gap-5 rounded-full bg-gray-900 py-2 pl-6 pr-2 text-sm font-semibold text-white transition-all hover:bg-primary"
            >
              হোমপেজে ফিরে যান
              <span className="flex size-8 items-center justify-center rounded-full bg-white/15 transition-transform group-hover:rotate-45">
                <ArrowUpRight size={17} />
              </span>
            </Link>
          </div>

          {/* গ্রাফিক এলিমেন্ট */}
          <div className="relative hidden aspect-square items-center justify-center md:flex">
            <div className="absolute size-[85%] rounded-full border border-gray-200" />
            <div className="absolute size-[65%] rounded-full border border-gray-200" />

            <div className="relative flex size-48 rotate-[-12deg] items-center justify-center rounded-[2.5rem] bg-primary shadow-2xl shadow-primary/20">
              <span className="text-7xl font-black text-white">?</span>
            </div>

            <span className="absolute right-2 top-16 rotate-12 rounded-full bg-white px-4 py-2 text-xs font-bold text-gray-500 shadow-sm">
              কিছু খুঁজে পাওয়া যায়নি
            </span>

            <span className="absolute bottom-16 left-0 -rotate-6 rounded-full bg-gray-900 px-4 py-2 text-xs font-bold text-white">
              ভুল ঠিকানা
            </span>
          </div>
        </div>

        {/* নিচের অংশ */}
        <div className="flex items-center justify-between border-t border-gray-200 pt-5">
          <p className="text-xs font-semibold text-gray-400">
            সত্য ও নির্ভরযোগ্য সংবাদ, সবার আগে।
          </p>

          <Link
            href="/"
            aria-label="হোমপেজ"
            className="text-gray-400 transition-colors hover:text-primary"
          >
            <ArrowLeft size={18} />
          </Link>
        </div>
      </div>
    </main>
  );
}
