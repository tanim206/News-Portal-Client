import { Settings2 } from "lucide-react";

import PasswordSettingsCard from "@/components/modules/admin/settings/password-settings-card";
import ProfileSettingsCard from "@/components/modules/admin/settings/profile-settings-card";

export default function SettingsPage() {
  return (
    <div className="mx-auto w-full max-w-4xl space-y-6">
      {/* Page Header */}
      <div className="flex items-start gap-3">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#176B45] text-white shadow-xs">
          <Settings2 className="size-5" />
        </span>

        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#172D24]">
            সেটিংস
          </h1>

          <p className="mt-1 text-sm text-[#68766d]">
            প্রোফাইল তথ্য ও পাসওয়ার্ড পরিচালনা করুন।
          </p>
        </div>
      </div>

      {/* Profile Section */}
      <ProfileSettingsCard />

      {/* Password Section */}
      <PasswordSettingsCard />
    </div>
  );
}
