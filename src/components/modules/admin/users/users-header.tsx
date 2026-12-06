"use client";

import { UserPlus, Users } from "lucide-react";

interface UsersHeaderProps {
  userCount: number;
  invitationCount: number;
  onInvite: () => void;
}

export function UsersHeader({
  userCount,
  invitationCount,
  onInvite,
}: UsersHeaderProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#DCE7DF] bg-white shadow-sm">
      <div className="bg-gradient-to-r from-[#104B34] via-[#145C40] to-[#176B45] px-6 py-6 sm:px-8 sm:py-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-[#F5B82E]">
              <Users className="size-5" />
            </div>

            <div>
              <h1 className="text-xl font-semibold text-white sm:text-2xl">
                ব্যবহারকারী ব্যবস্থাপনা
              </h1>

              <p className="mt-1 max-w-xl text-sm text-[#CFE3D7]">
                সুপার অ্যাডমিন হিসেবে অ্যাডমিন আমন্ত্রণ, নিশ্চিতকরণ, পাসওয়ার্ড
                অ্যাসাইন ও ইমেইল পাঠানো নিয়ন্ত্রণ করুন।
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-white">
              <p className="text-xs text-[#CFE3D7]">মোট অ্যাডমিন</p>
              <p className="text-lg font-semibold">{userCount}</p>
            </div>

            <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-2 text-white">
              <p className="text-xs text-[#CFE3D7]">আমন্ত্রণ</p>
              <p className="text-lg font-semibold">{invitationCount}</p>
            </div>

            <button
              type="button"
              onClick={onInvite}
              className="inline-flex items-center gap-2 rounded-lg bg-[#F5B82E] px-4 py-2.5 text-sm font-semibold text-[#173B2A] transition-all hover:bg-[#E9A91F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5B82E]/50"
            >
              <UserPlus className="size-4" />
              নতুন অ্যাডমিন আমন্ত্রণ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
