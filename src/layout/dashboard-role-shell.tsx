"use client";

import type { ReactNode } from "react";

import { useGetMe } from "@/hooks";

import DashboardShell from "./dashboard-shell";

/**
 * Renders the dashboard shell with the *real* signed-in role so role based
 * sidebar entries (e.g. Super Admin user management) show up correctly.
 */
export default function DashboardRoleShell({
  children,
}: {
  children: ReactNode;
}) {
  const { data } = useGetMe();

  const role = data?.data?.role ?? "ADMIN";

  return <DashboardShell role={role}>{children}</DashboardShell>;
}
