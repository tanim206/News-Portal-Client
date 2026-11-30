import type { Metadata } from "next";
import Link from "next/link";
import { Check, Mail, Phone, Target } from "lucide-react";

import { getCategoryUrl } from "@/lib/navigation";

export const metadata: Metadata = {
  title: "বিজ্ঞাপন",
  description:
    "সংবাদচিত্রে আপনার প্রতিষ্ঠানের প্রচারের জন্য বিভিন্ন বিজ্ঞাপন প্যাকেজ ও যোগাযোগের তথ্য।",
};

const PACKAGES = [
  {
    name: "ব্যানার বিজ্ঞাপন",
    description: "হোমপেজ ও ক্যাটাগরি পেজের উপরে ও পাশে ব্যানার স্লট।",
    features: ["ডেস্কটপ ও মোবাইল", "সাপ্তাহিক/মাসিক প্যাকেজ", "ক্লিক রিপোর্ট"],
  },
  {
    name: "স্পনসর্ড সংবাদ",
    description: "আপনার প্রতিষ্ঠানের প্রেস রিলিজ ও বিশেষ প্রতিবেদন প্রকাশ।",
    features: ["এডিটোরিয়াল সাপোর্ট", "সোশ্যাল শেয়ার", "লিঙ্ক-ইন রিপোর্ট"],
  },
  {
    name: "নিউজলেটার স্পন্সরশিপ",
    description: "আমাদের পাঠকদের কাছে সরাসরি আপনার অফার পৌঁছে দিন।",
    features: ["রোজকার পাঠক", "টার্গেটেড অডিয়েন্স", "পারফরম্যান্স রিপোর্ট"],
  },
];

export default function AdvertisePage() {
  return (
    <div className="space-y-10 py-2">
      {/* HEADER */}
      <section className="overflow-hidden rounded-xl bg-[#176B45] px-6 py-10 text-white md:px-10">
        <p className="text-xs font-bold uppercase tracking-widest text-[#F5C542]">
          Advertisement
        </p>

        <h1 className="mt-3 text-3xl font-bold leading-tight md:text-4xl">
          বিজ্ঞাপন দিন — আমাদের পাঠকদের কাছে পৌঁছান
        </h1>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80 md:text-base">
          সংবাদচিত্রের বাংলা ভাষাভিমানী পাঠকগোষ্ঠীর সাথে আপনার প্রতিষ্ঠানকে
          যুক্ত করুন। ব্যানার, স্পনসর্ড সংবাদ ও নিউজলেটার — সবই এক জায়গায়।
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="mailto:news@somvadchitra.com?subject=বিজ্ঞাপন%20সম্পর্কে"
            className="inline-flex items-center gap-2 rounded-md bg-[#F5C542] px-5 py-3 text-sm font-bold text-[#104B34] transition hover:bg-white"
          >
            <Mail size={16} />
            ইমেইল পাঠান
          </a>

          <Link
            href="/latest"
            className="inline-flex items-center gap-2 rounded-md border border-white/40 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
          >
            <Target size={16} />
            সংবাদ দেখুন
          </Link>
        </div>
      </section>

      {/* PACKAGES */}
      <section>
        <div className="mb-5 border-b-2 border-[#176B45] pb-3">
          <p className="text-xs font-bold uppercase tracking-wider text-[#176B45]">
            Packages
          </p>

          <h2 className="mt-1 text-xl font-bold text-gray-900 md:text-2xl">
            বিজ্ঞাপন প্যাকেজ
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PACKAGES.map((item) => (
            <article
              key={item.name}
              className="flex flex-col rounded-xl border border-gray-200 bg-white p-6 transition hover:-translate-y-0.5 hover:border-[#176B45] hover:shadow-lg"
            >
              <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                {item.description}
              </p>

              <ul className="mt-4 space-y-2">
                {item.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-gray-700"
                  >
                    <Check size={15} className="shrink-0 text-[#176B45]" />
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="mailto:news@somvadchitra.com?subject=বিজ্ঞাপন%20প্যাকেজ"
                className="mt-6 inline-flex items-center justify-center rounded-md border border-[#176B45] px-4 py-2.5 text-sm font-bold text-[#176B45] transition hover:bg-[#176B45] hover:text-white"
              >
                রেট কার্ড নিন
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="rounded-xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-bold text-gray-900">যোগাযোগ</h2>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <a
            href="mailto:news@somvadchitra.com"
            className="flex items-center gap-3 rounded-lg bg-[#F5F8F5] px-4 py-3.5 text-sm font-semibold text-[#176B45] transition hover:bg-[#EAF4EE]"
          >
            <Mail size={17} />
            news@somvadchitra.com
          </a>

          <a
            href="tel:+8801700000000"
            className="flex items-center gap-3 rounded-lg bg-[#F5F8F5] px-4 py-3.5 text-sm font-semibold text-[#176B45] transition hover:bg-[#EAF4EE]"
          >
            <Phone size={17} />
            +৮৮০ ১৭০০-০০০০০০
          </a>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {["national", "sports", "economy", "international"].map((slug) => (
            <Link
              key={slug}
              href={getCategoryUrl(slug)}
              className="rounded-full bg-gray-100 px-3.5 py-2 text-xs font-semibold text-gray-700 transition hover:bg-[#176B45] hover:text-white"
            >
              জনপ্রিয় বিভাগ
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
