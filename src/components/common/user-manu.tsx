"use client";

import { useQueryClient } from "@tanstack/react-query";
import { ChevronsUpDown, LogOut, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

import { useGetMe, useLogout } from "@/hooks";
import type { UserRole } from "@/types";
import { toast } from "../ui/toast";

export default function UserMenu() {
  const { mutate: logout } = useLogout();
  const { data } = useGetMe();
  const { state } = useSidebar();

  const router = useRouter();
  const queryClient = useQueryClient();

  const user = data?.data;
  const role: UserRole | undefined = user?.role;

  if (!user || !role) return null;

  const getInitials = (name: string) =>
    name ? name.substring(0, 2).toUpperCase() : "AD";

  const roleLabel = role === "SUPER_ADMIN" ? "সুপার অ্যাডমিন" : "অ্যাডমিন";

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => {
        toast.add({
          title: "লগআউট সফল হয়েছে",
          description: "আবার দেখা হবে!",
          type: "success",
        });

        queryClient.clear();
        queryClient.removeQueries({ queryKey: ["user"] });

        router.push("/");
      },

      onError: (err) => {
        toast.add({
          title: "লগআউট ব্যর্থ হয়েছে",
          description: err.message || "আবার চেষ্টা করুন",
          type: "error",
        });
      },
    });
  };

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          {/* Profile Trigger */}
          <DropdownMenuTrigger
            render={
              <SidebarMenuButton
                size="lg"
                tooltip={user.fullName}
                className="
                  group h-[58px] cursor-pointer rounded-xl
                  border border-white/[0.08] px-2
                  text-white transition-all duration-200
                  hover:!bg-white/[0.07] hover:!text-white
                  data-[state=open]:!bg-white/[0.07]
                  data-[state=open]:!text-white
                "
              />
            }
          >
            <Avatar className="size-10 shrink-0 rounded-full border border-white/15">
              <AvatarImage
                src={user.avatar ?? undefined}
                alt={user.fullName}
                className="rounded-full object-cover"
              />

              <AvatarFallback className="rounded-full bg-[#205B35] text-sm font-semibold text-lime-400">
                {getInitials(user.fullName)}
              </AvatarFallback>
            </Avatar>

            <div className="grid min-w-0 flex-1 gap-1 text-left leading-tight group-data-[collapsible=icon]:hidden">
              <span className="truncate text-sm font-semibold text-white">
                {user.fullName}
              </span>

              <span className="truncate text-xs text-[#A9C0B1]">
                {user.email}
              </span>
            </div>

            <ChevronsUpDown className="ml-auto size-4 shrink-0 text-[#91AD9C] transition-colors group-hover:text-white group-data-[collapsible=icon]:hidden" />
          </DropdownMenuTrigger>

          {/* Dropdown Content */}
          {state === "expanded" && (
            <DropdownMenuContent
              side="top"
              align="start"
              sideOffset={8}
              className="
                z-50 w-[var(--radix-dropdown-menu-trigger-width)]
                min-w-0 overflow-hidden rounded-xl
                border border-white/[0.12]
                bg-[#0B3D20] p-1.5 text-white
                shadow-[0_12px_40px_rgba(0,0,0,0.35)]
              "
            >
              {/* Profile Information */}
              <DropdownMenuGroup>
                <DropdownMenuLabel className="p-0 font-normal">
                  <div className="flex items-center gap-3 rounded-lg px-2 py-2.5">
                    <Avatar className="size-10 shrink-0 rounded-full border border-white/15">
                      <AvatarImage
                        src={user.avatar ?? undefined}
                        alt={user.fullName}
                        className="rounded-full object-cover"
                      />

                      <AvatarFallback className="rounded-full bg-[#205B35] text-sm font-semibold text-lime-400">
                        {getInitials(user.fullName)}
                      </AvatarFallback>
                    </Avatar>

                    <div className="grid min-w-0 flex-1 gap-1">
                      <span className="truncate text-sm font-semibold text-white">
                        {user.fullName}
                      </span>

                      <span className="truncate text-xs text-[#A9C0B1]">
                        {user.email}
                      </span>
                    </div>
                  </div>
                </DropdownMenuLabel>
              </DropdownMenuGroup>

              {/* Account & Role */}
              <div className="my-1 border-t border-white/[0.10]" />

              <div className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <ShieldCheck className="size-4 shrink-0 text-lime-400" />

                  <span className="truncate text-xs font-medium text-[#C0D4C8]">
                    অ্যাকাউন্টের ধরন
                  </span>
                </div>

                <span className="shrink-0 rounded-md border border-lime-400/15 bg-lime-400/10 px-2 py-1 text-[10px] font-semibold text-lime-300">
                  {roleLabel}
                </span>
              </div>

              {/* Divider */}
              <div className="my-1 h-px bg-white/[0.10]" />

              {/* Logout */}
              <DropdownMenuItem
                onSelect={handleLogout}
                className="
                  group flex h-10 cursor-pointer items-center gap-2.5
                  rounded-lg px-2.5 text-sm font-medium
                  text-red-300 transition-colors duration-150
                  hover:!bg-gray-100 hover:!text-red-600
                  focus:!bg-gray-100 focus:!text-red-600
                "
              >
                <LogOut className="size-4 shrink-0 transition-colors group-hover:text-red-600 group-focus:text-red-600" />
                <span>লগআউট</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          )}
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
