import { Settings2 } from "lucide-react";

import PasswordSettingsCard from "@/components/modules/admin/settings/password-settings-card";
import ProfileSettingsCard from "@/components/modules/admin/settings/profile-settings-card";

export default function SettingsPage() {
  return (
    <div className="mx-auto w-full  space-y-6">
      <div className="w-full">
        {/* Page Heading */}
        <div className="overflow-hidden rounded-2xl border border-[#DCE7DF] bg-white shadow-sm">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#104B34] via-[#145C40] to-[#176B45] px-6 py-6 sm:px-8 sm:py-7">
            <div className="flex items-center gap-3">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-[#F5B82E]">
                <Settings2 className="size-5" />
              </div>

              <div className="min-w-0">
                <p className="mb-1 text-xs font-semibold tracking-wide text-[#F5B82E]">
                  অ্যাকাউন্ট ব্যবস্থাপনা
                </p>

                <h1 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                  সেটিংস
                </h1>

                <p className="mt-2 text-xs leading-6 text-white/75 sm:text-sm">
                  আপনার প্রোফাইল তথ্য হালনাগাদ করুন এবং অ্যাকাউন্টের নিরাপত্তা ও
                  ব্যক্তিগত সেটিংস পরিচালনা করুন।
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Information Bar */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E8EEE9] bg-white px-6 py-3 sm:px-8">
            <div className="flex items-center gap-2 text-xs text-[#68766D]">
              <span className="size-2 rounded-full bg-[#176B45]" />
              প্রোফাইল তথ্য ও ব্যক্তিগত সেটিংস
            </div>

            <div className="flex items-center gap-2 text-xs text-[#68766D]">
              <span className="size-2 rounded-full bg-[#F5B82E]" />
              অ্যাকাউন্টের নিরাপত্তা নিশ্চিত করুন
            </div>
          </div>
        </div>

        
      </div>

      {/* Profile Section */}
      <ProfileSettingsCard />

      {/* Password Section */}
      <PasswordSettingsCard />
    </div>
  );
}
