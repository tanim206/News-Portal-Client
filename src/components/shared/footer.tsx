"use client";

import Link from "next/link";
import { Newspaper, Mail, MapPin, Phone } from "lucide-react";

import { NAVIGATION_GROUPS, QUICK_LINKS, SOCIAL_LINKS } from "@/data/navItem";

const getCategoryUrl = (slug: string) =>
  `/article-category/${encodeURIComponent(slug)}`;

function getBanglaYear() {
  return new Intl.NumberFormat("bn-BD", {
    useGrouping: false,
  }).format(new Date().getFullYear());
}

export default function SiteFooter() {
  const banglaYear = getBanglaYear();

  return (
    <footer className="mt-12 border-t-4 border-[#F5C542] bg-[#104B34] text-white">
      {/* Main Footer Content */}
      <div className="mx-auto max-w-[1320px] px-4 py-10 md:px-5 lg:py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Info */}
          <div className="space-y-3">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-md bg-[#176B45] text-[#F5C542]">
                <Newspaper size={26} />
              </div>
              <div>
                <span className="block text-xl font-bold leading-none text-white">
                  সংবাদচিত্র
                </span>
                <span className="mt-1 block text-xs font-medium text-white/75">
                  সত্য, ন্যায় ও নির্ভীক সংবাদ
                </span>
              </div>
            </Link>

            <p className="text-xs leading-6 text-white/80">
              দেশ, বিভাগ, জেলা ও বিশ্বের সর্বশেষ নির্ভরযোগ্য সংবাদ, বিশ্লেষণ এবং
              প্রতিবেদন সবার আগে পড়তে আমাদের সাথে থাকুন।
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-2 pt-1">
              {SOCIAL_LINKS.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="flex size-8 items-center justify-center rounded bg-white/10 text-white transition-colors duration-200 hover:bg-[#F5C542] hover:text-[#104B34]"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Main Categories */}
          <div>
            <h2 className="mb-3.5 border-b border-white/15 pb-2 text-sm font-bold text-[#F5C542]">
              প্রধান বিভাগসমূহ
            </h2>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2 text-xs">
              {NAVIGATION_GROUPS.slice(0, 8).map((group) => (
                <li key={group.slug}>
                  <Link
                    href={getCategoryUrl(group.slug)}
                    className="inline-block text-white/85 transition-colors duration-200 hover:text-[#F5C542]"
                  >
                    {group.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="mb-3.5 border-b border-white/15 pb-2 text-sm font-bold text-[#F5C542]">
              প্রয়োজনীয় লিংক
            </h2>
            <ul className="space-y-2 text-xs">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block text-white/85 transition-colors duration-200 hover:text-[#F5C542]"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/advertise"
                  className="inline-block text-white/85 transition-colors duration-200 hover:text-[#F5C542]"
                >
                  বিজ্ঞাপন নীতিমালা
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h2 className="mb-3.5 border-b border-white/15 pb-2 text-sm font-bold text-[#F5C542]">
              যোগাযোগ
            </h2>
            <ul className="space-y-2.5 text-xs text-white/85">
              <li className="flex items-start gap-2">
                <MapPin size={14} className="mt-0.5 shrink-0 text-[#F5C542]" />
                <span>সিলেট ও মৌলভীবাজার, বাংলাদেশ</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={14} className="shrink-0 text-[#F5C542]" />
                <span>contact@songbadchitro.example</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={14} className="shrink-0 text-[#F5C542]" />
                <span>সম্পাদকীয় ও বিজ্ঞাপন ডেস্ক</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-white/10 bg-[#0B3625]">
        <div className="mx-auto flex max-w-[1320px] flex-col items-center justify-between gap-2 px-4 py-3.5 text-xs text-white/75 sm:flex-row md:px-5">
          <p>© {banglaYear} সংবাদচিত্র। সর্বস্বত্ব সংরক্ষিত।</p>
          <p>সত্য, ন্যায় ও নির্ভীক সংবাদ</p>
        </div>
      </div>
    </footer>
  );
}
