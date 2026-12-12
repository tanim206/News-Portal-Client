"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, PanelLeftClose } from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarTrigger,
} from "@/components/ui/sidebar";

import type { SidebarItems, UserRole } from "@/types";
import { adminRoutes, superAdminRoutes } from "@/routes/admin.route";
import UserMenu from "@/components/common/user-manu";
import NewsPortalLogo from "@/components/common/logo";

const sidebarRoutes: Partial<Record<UserRole, SidebarItems>> = {
  ADMIN: adminRoutes,
  SUPER_ADMIN: superAdminRoutes,
};

const activeClass = "!bg-[#205B2C] !text-white [&>svg]:!text-[#A3E635]";

const hoverClass =
  "hover:!bg-[#174B27] hover:!text-white hover:[&>svg]:!text-[#A3E635]";

export function DashboardSidebar({ role }: { role: UserRole }) {
  const pathname = usePathname();
  const routes = sidebarRoutes[role] ?? [];

  const isActive = (url: string) =>
    pathname === url || pathname.startsWith(`${url}/`);

  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};

    routes.forEach(({ items }) => {
      items.forEach((item) => {
        if (
          item.items?.some((sub) => isActive(sub.url)) ||
          (item.items?.length && isActive(item.url))
        ) {
          initial[item.title] = true;
        }
      });
    });

    return initial;
  });

  useEffect(() => {
    setOpenMenus((prev) => {
      const next = { ...prev };

      routes.forEach(({ items }) => {
        items.forEach((item) => {
          if (item.items?.some((sub) => isActive(sub.url))) {
            next[item.title] = true;
          }
        });
      });

      return next;
    });
  }, [pathname]);

  const toggleMenu = (title: string) => {
    setOpenMenus((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  };

  return (
    <Sidebar
      collapsible="icon"
      className="
        border-r border-white/[0.07]
        [&_[data-sidebar=sidebar]]:bg-[#073D20]
        [&_[data-sidebar=sidebar]]:text-[#C3D5C8]
      "
    >
      {/* Header */}
      <SidebarHeader className="border-b border-white/[0.07] bg-[#073D20] px-3 py-3">
        <div className="flex h-10 items-center justify-between gap-2">
          <div className="flex min-w-0 flex-1 items-center justify-center overflow-hidden">
            <NewsPortalLogo />
          </div>

          <SidebarTrigger className="hidden size-8 rounded-md text-[#9BB5A2] hover:bg-white/10 hover:text-white md:flex">
            <PanelLeftClose className="size-4" />
          </SidebarTrigger>
        </div>
      </SidebarHeader>

      {/* Navigation */}
      <SidebarContent className="scrollbar-thin scrollbar-thumb-white/10 bg-[#073D20] px-2 py-3">
        {routes.map((group) => (
          <SidebarGroup key={group.title} className="py-1.5">
            <SidebarGroupLabel className="mb-1 h-6 px-2.5 text-[9px] font-semibold uppercase tracking-[0.13em] text-[#8EAD98] group-data-[collapsible=icon]:hidden">
              {group.title}
            </SidebarGroupLabel>

            <SidebarGroupContent>
              <SidebarMenu className="gap-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const hasSubItems = Boolean(item.items?.length);
                  const active = isActive(item.url);
                  const childActive = Boolean(
                    item.items?.some((sub) => isActive(sub.url)),
                  );
                  const parentActive = active || childActive;
                  const isOpen = Boolean(openMenus[item.title]);

                  return (
                    <SidebarMenuItem key={item.title}>
                      {hasSubItems ? (
                        <>
                          <SidebarMenuButton
                            tooltip={item.title}
                            isActive={parentActive}
                            onClick={() => toggleMenu(item.title)}
                            className={`h-8 rounded-md px-2.5 text-[11px] transition-colors duration-150 ${
                              parentActive ? activeClass : hoverClass
                            }`}
                          >
                            <Icon className="size-[15px] shrink-0 text-[#A2B9A9]" />

                            <span className="min-w-0 flex-1 truncate font-medium group-data-[collapsible=icon]:hidden">
                              {item.title}
                            </span>

                            <ChevronRight
                              className={`size-3.5 shrink-0 text-[#8EAD98] transition-transform duration-200 group-data-[collapsible=icon]:hidden ${
                                isOpen ? "rotate-90" : ""
                              }`}
                            />
                          </SidebarMenuButton>

                          {/* Submenu */}
                          <div
                            className={`grid transition-[grid-template-rows] duration-200 group-data-[collapsible=icon]:hidden ${
                              isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                            }`}
                          >
                            <div className="overflow-hidden">
                              <SidebarMenuSub className="mx-3 mt-1 border-l border-white/10 px-2 py-1">
                                {item.items?.map((sub) => {
                                  const subActive = isActive(sub.url);

                                  return (
                                    <SidebarMenuSubItem key={sub.url}>
                                      <SidebarMenuSubButton
                                        isActive={subActive}
                                        render={<Link href={sub.url} />}
                                        className={`h-7 rounded-md px-2 text-[10px] transition-colors ${
                                          subActive
                                            ? "bg-[#205B2C] !text-white"
                                            : "text-[#A9C0B1] hover:bg-[#174B27] hover:text-white"
                                        }`}
                                      >
                                        <span
                                          className={`size-1.5 shrink-0 rounded-full ${
                                            subActive
                                              ? "bg-[#A3E635]"
                                              : "bg-[#789985]"
                                          }`}
                                        />
                                        <span className="truncate">
                                          {sub.title}
                                        </span>
                                      </SidebarMenuSubButton>
                                    </SidebarMenuSubItem>
                                  );
                                })}
                              </SidebarMenuSub>
                            </div>
                          </div>
                        </>
                      ) : (
                        <SidebarMenuButton
                          tooltip={item.title}
                          isActive={active}
                          render={<Link href={item.url} />}
                          className={`h-8 rounded-md px-2.5 text-[11px] transition-colors duration-150 ${
                            active ? activeClass : hoverClass
                          }`}
                        >
                          <Icon className="size-[15px] shrink-0 text-[#A2B9A9]" />

                          <span className="min-w-0 flex-1 truncate font-medium">
                            {item.title}
                          </span>
                        </SidebarMenuButton>
                      )}

                      {item.badge !== undefined && (
                        <SidebarMenuBadge className="right-2 h-4 rounded bg-[#A3E635] px-1 text-[9px] font-bold text-[#123D20]">
                          {item.badge}
                        </SidebarMenuBadge>
                      )}
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      {/* Footer */}
      <SidebarFooter className="gap-2 border-t border-white/[0.07] p-2">
        <div className="rounded-lg border border-[#477C3F]/50 bg-gradient-to-br from-[#205B2C] to-[#10451F] p-3 group-data-[collapsible=icon]:hidden">
          <p className="text-[11px] font-semibold text-white">
            নিউজ পোর্টাল ব্যবস্থাপনা
          </p>
          <p className="mt-1 text-[10px] leading-relaxed text-[#C0D4C8]">
            আপনার সংবাদ, ক্যাটাগরি ও মিডিয়া সহজেই পরিচালনা করুন।
          </p>
          <p className="mt-2 text-[10px] font-semibold text-[#A3E635]">
            আরও জানুন →
          </p>
        </div>

        <UserMenu />
      </SidebarFooter>
    </Sidebar>
  );
}
