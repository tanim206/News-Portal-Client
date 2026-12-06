import type { ReactNode } from "react";

import AuthGuard from "@/auth/auth-guard";
import RoleGuard from "@/auth/role-guard";
import DashboardRoleShell from "@/layout/dashboard-role-shell";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <AuthGuard>
      <RoleGuard roles={["ADMIN", "SUPER_ADMIN"]}>
        <DashboardRoleShell>{children}</DashboardRoleShell>
      </RoleGuard>
    </AuthGuard>
  );
}
