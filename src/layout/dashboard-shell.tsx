"use client";

import type { ReactNode, CSSProperties } from "react";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";

import type { UserRole } from "@/types/user.type";
import { DashboardSidebar } from "./dashboard-sidebar";
import UserProfile from "@/components/common/user-profile";

import { ExternalLink, PanelLeft, LayoutDashboard, Search } from "lucide-react";
import { FaYoutube } from "react-icons/fa6";

const roleTitles: Partial<Record<UserRole, string>> = {
  SUPER_ADMIN: "সুপার অ্যাডমিন",
  ADMIN: "অ্যাডমিন",
};

export default function DashboardShell({
  children,
  role,
}: {
  children: ReactNode;
  role: UserRole;
}) {
  const dashboardTitle = roleTitles[role] ?? "ড্যাশবোর্ড";

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "/";
  const youtubeUrl =
    process.env.NEXT_PUBLIC_YOUTUBE_URL || "https://www.youtube.com";

  return (
    <SidebarProvider
      defaultOpen={true}
      style={
        {
          "--sidebar-width": "16rem",
          "--sidebar-width-icon": "4.25rem",
        } as CSSProperties
      }
    >
      <DashboardSidebar role={role} />

      <SidebarInset className="min-h-svh min-w-0 bg-[#F5F7F5]">
        {/* Dashboard Topbar */}
        <header className="sticky top-0 z-40 border-b border-[#E9EDE9] bg-white/95 backdrop-blur-xl">
          <div className="flex min-h-[68px] items-center justify-between gap-3 px-3 sm:px-5 lg:px-7">
            {/* Left Section */}
            <div className="flex min-w-0 items-center gap-3">
              <div className="hidden h-8 w-px bg-[#E8ECE8] sm:block" />

              <div className="min-w-0">
                <div className="flex items-center gap-2 text-[10px] text-[#98A198]">
                  <LayoutDashboard size={12} />
                  <span>ড্যাশবোর্ড</span>
                  <span>/</span>
                  <span className="text-[#536057]">{dashboardTitle}</span>
                </div>

                <h1 className="mt-1 truncate text-sm font-bold text-[#26352B]">
                  স্বাগতম, {dashboardTitle}
                </h1>
              </div>
            </div>

            {/* Right Section */}
            <div className="flex shrink-0 items-center gap-2">
              {/* YouTube */}
              <a
                href={youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="YouTube চ্যানেল"
                className="flex h-9 items-center gap-2 rounded-lg border border-[#E9E9E9] bg-white px-2.5 text-xs font-semibold text-[#333] transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 sm:px-3"
              >
                <FaYoutube size={17} className="text-[#E62117]" />
                <span className="hidden sm:inline">YouTube</span>
              </a>

              {/* Live Website */}
              <a
                href={siteUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="লাইভ ওয়েবসাইট দেখুন"
                className="flex h-9 items-center text-white gap-2 rounded-lg bg-[#176B45] px-2.5 text-xs font-bold text-[#253B17] transition  sm:px-3"
              >
                <ExternalLink size={15} />
                <span className="hidden  sm:inline">Live Site</span>
              </a>

            

              {/* User Profile */}
              <UserProfile />
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <main className="min-h-[calc(100svh-68px)] min-w-0">
          <div className="mx-auto flex w-full max-w-[1800px] flex-col gap-5 p-3 sm:gap-6 sm:p-5 lg:p-7">
            {children}
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
