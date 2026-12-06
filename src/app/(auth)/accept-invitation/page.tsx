import type { Metadata } from "next";
import { Suspense } from "react";

import AcceptInvitation from "@/components/modules/admin/users/accept-invitation";

export const metadata: Metadata = {
  title: "আমন্ত্রণ গ্রহণ",
};

export default function AcceptInvitationPage() {
  return (
    <div className="mx-auto my-10 w-full max-w-lg">
      <Suspense
        fallback={
          <div className="rounded-2xl border border-[#DCE7DF] bg-white p-7 text-center text-sm text-muted-foreground shadow-sm">
            লোড হচ্ছে...
          </div>
        }
      >
        <AcceptInvitation />
      </Suspense>
    </div>
  );
}
