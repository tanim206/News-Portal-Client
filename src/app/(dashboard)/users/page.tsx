import type { Metadata } from "next";

import RoleGuard from "@/auth/role-guard";
import UsersPageClient from "@/components/modules/admin/users/users-page-client";

export const metadata: Metadata = {
  title: "ব্যবহারকারী ব্যবস্থাপনা",
};

export default function UsersPage() {
  return (
    <RoleGuard roles={["SUPER_ADMIN"]}>
      <UsersPageClient />
    </RoleGuard>
  );
}
