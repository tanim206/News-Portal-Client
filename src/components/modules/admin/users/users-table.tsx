"use client";

import { useState } from "react";

import {
  Ban,
  CheckCircle2,
  KeyRound,
  Mail,
  MoreHorizontal,
  ShieldCheck,
  Trash2,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import type { AssignPasswordMode } from "./assign-password-dialog";
import type { IUser, UserRole } from "@/types";

interface UsersTableProps {
  users: IUser[];
  isLoading?: boolean;
  onAction: (user: IUser, action: AssignPasswordMode) => void;
  onToggleStatus: (user: IUser) => void;
  onDelete: (user: IUser) => void;
  onSendEmail: (user: IUser, password: string) => void;
  sendingUserId?: string | null;
}

const roleLabels: Record<UserRole, string> = {
  SUPER_ADMIN: "সুপার অ্যাডমিন",
  ADMIN: "অ্যাডমিন",
  MODERATOR: "মডারেটর",
  REPORTER: "রিপোর্টার",
  USER: "ব্যবহারকারী",
};

const roleStyles: Partial<Record<UserRole, string>> = {
  SUPER_ADMIN: "border-transparent bg-amber-100 text-amber-800",
  ADMIN: "border-transparent bg-[#E1EDE5] text-[#176B45]",
};

const accessLabels: Record<UserRole, { text: string; canDelete: boolean }> = {
  SUPER_ADMIN: { text: "তৈরি • সম্পাদনা • ডিলিট", canDelete: true },
  ADMIN: { text: "তৈরি • সম্পাদনা • স্ট্যাটাস", canDelete: false },
  MODERATOR: { text: "তৈরি • সম্পাদনা", canDelete: false },
  REPORTER: { text: "তৈরি • সম্পাদনা", canDelete: false },
  USER: { text: "শুধু পড়া", canDelete: false },
};

function formatDate(value: string | Date | undefined): string {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("bn-BD", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function UsersTable({
  users,
  isLoading,
  onAction,
  onToggleStatus,
  onDelete,
  onSendEmail,
  sendingUserId,
}: UsersTableProps) {
  const [inlinePasswords, setInlinePasswords] = useState<
    Record<string, string>
  >({});

  if (isLoading) {
    return (
      <div className="space-y-3 p-5">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="flex items-center gap-4 rounded-xl border border-gray-100 p-4"
          >
            <div className="size-10 animate-pulse rounded-full bg-gray-100" />

            <div className="flex-1 space-y-2">
              <div className="h-3.5 w-40 animate-pulse rounded bg-gray-100" />
              <div className="h-3 w-56 animate-pulse rounded bg-gray-100" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 px-6 py-14 text-center">
        <div className="flex size-12 items-center justify-center rounded-full bg-[#F1F7F3] text-[#176B45]">
          <Users className="size-6" />
        </div>

        <p className="font-medium text-[#435449]">কোনো অ্যাডমিন পাওয়া যায়নি</p>

        <p className="max-w-sm text-sm text-muted-foreground">
          উপরের <strong>নতুন অ্যাডমিন আমন্ত্রণ</strong> বোতাম চেপে প্রথম অ্যাডমিন
          আমন্ত্রণ করুন।
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <Table className="min-w-[860px]">
        <TableHeader className="bg-[#F7FAF8]">
          <TableRow className="border-[#E5ECE7] hover:bg-transparent">
            <TableCell header className="pl-6 text-[#435449]">
              রোল
            </TableCell>
            <TableCell header className="text-[#435449]">
              নাম ও ইমেইল
            </TableCell>
            <TableCell header className="text-[#435449]">
              আর্টিকেল এক্সেস
            </TableCell>
            <TableCell header className="pr-6 text-right text-[#435449]">
              অ্যাকশন
            </TableCell>
          </TableRow>
        </TableHeader>

        <TableBody>
          {users.map((user) => {
            const access = accessLabels[user.role] ?? accessLabels.USER;
            const isSending = sendingUserId === user.userId;
            // One-shot onboarding finished: password assigned AND the
            // credentials email has been delivered.
            const credentialsSent = user.credentialsSent === true;
            const needsPassword = !credentialsSent && user.hasPassword === false;

            return (
              <TableRow key={user.userId} className="border-[#EDF1EE]">
                <TableCell className="pl-6 align-top">
                  <div className="flex flex-col items-start gap-1.5">
                    <Badge
                      variant="outline"
                      className={roleStyles[user.role] ?? "border-gray-200"}
                    >
                      {roleLabels[user.role] ?? user.role}
                    </Badge>

                    <Badge
                      variant={user.status === "ACTIVE" ? "success" : "destructive"}
                      className="text-[11px]"
                    >
                      {user.status === "ACTIVE" ? "সক্রিয়" : "ব্লকড"}
                    </Badge>
                  </div>
                </TableCell>

                <TableCell className="align-top">
                  <div className="space-y-1.5">
                    <p className="font-medium text-[#173B2A]">
                      {user.fullName || "—"}
                    </p>

                    <p className="break-all text-sm text-muted-foreground">
                      {user.email}
                    </p>

                    <p className="text-xs text-muted-foreground">
                      যোগদান: {formatDate(user.createdAt)}
                    </p>

                    <p
                      className={`flex items-center gap-1.5 text-xs ${
                        credentialsSent
                          ? "text-emerald-600"
                          : user.hasPassword
                            ? "text-amber-600"
                            : "text-muted-foreground"
                      }`}
                    >
                      {credentialsSent ? (
                        <CheckCircle2 className="size-3.5 shrink-0" />
                      ) : user.hasPassword ? (
                        <Mail className="size-3.5 shrink-0" />
                      ) : (
                        <KeyRound className="size-3.5 shrink-0" />
                      )}

                      {credentialsSent
                        ? "ক্রেডেনশিয়াল ইমেইল পাঠানো হয়েছে"
                        : user.hasPassword
                          ? "পাসওয়ার্ড সেট হয়েছে, ইমেইল বাকি"
                          : "পাসওয়ার্ড সেট হয়নি"}
                    </p>

                    {needsPassword && (
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <Input
                          type="password"
                          value={inlinePasswords[user.userId] ?? ""}
                          onChange={(event) =>
                            setInlinePasswords((previous) => ({
                              ...previous,
                              [user.userId]: event.target.value,
                            }))
                          }
                          placeholder="পাসওয়ার্ড লিখুন"
                          disabled={isSending}
                          className="h-8 w-40 text-sm"
                          autoComplete="new-password"
                        />

                        <Button
                          type="button"
                          size="sm"
                          onClick={() =>
                            onSendEmail(
                              user,
                              inlinePasswords[user.userId] ?? "",
                            )
                          }
                          disabled={
                            isSending ||
                            (inlinePasswords[user.userId] ?? "").length < 8
                          }
                          className="h-8 gap-1.5 bg-[#176B45] text-white hover:bg-[#145C40]"
                        >
                          {isSending ? (
                            <Spinner />
                          ) : (
                            <Mail className="size-3.5" />
                          )}
                          সেন্ড ইমেইল
                        </Button>
                      </div>
                    )}
                  </div>
                </TableCell>

                <TableCell className="align-top">
                  <div className="flex items-center gap-1.5 text-sm text-[#435449]">
                    <ShieldCheck
                      className={`size-4 ${access.canDelete ? "text-amber-600" : "text-[#176B45]"}`}
                    />

                    <span>{access.text}</span>
                  </div>

                  {!access.canDelete && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      ডিলিট বোতাম শুধু সুপার অ্যাডমিনের জন্য
                    </p>
                  )}
                </TableCell>

                <TableCell className="pr-6 align-top">
                  <div className="flex justify-end">
                    <DropdownMenu>
                      <DropdownMenuTrigger
                        type="button"
                        aria-label={`${user.email} এর কার্যক্রম`}
                        className="inline-flex size-8 items-center justify-center rounded-lg border border-[#E5ECE7] text-[#78877D] transition-colors hover:bg-[#EAF3ED] hover:text-[#176B45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#176B45]/30"
                      >
                        <MoreHorizontal className="size-5" />
                      </DropdownMenuTrigger>

                      <DropdownMenuContent
                        align="end"
                        sideOffset={6}
                        className="w-56 rounded-xl border border-[#E5ECE7] bg-white p-1.5 shadow-lg shadow-[#173D28]/10"
                      >
                        {!credentialsSent && (
                          <>
                            <DropdownMenuItem
                              onClick={() => onAction(user, "set")}
                              className="cursor-pointer gap-2 rounded-lg px-2.5 py-2 text-sm text-[#435449] focus:bg-[#EAF3ED] focus:text-[#176B45]"
                            >
                              <KeyRound className="size-4 text-[#176B45]" />
                              পাসওয়ার্ড সেট করুন
                            </DropdownMenuItem>

                            <DropdownMenuItem
                              onClick={() => onAction(user, "email")}
                              className="cursor-pointer gap-2 rounded-lg px-2.5 py-2 text-sm text-[#435449] focus:bg-[#EAF3ED] focus:text-[#176B45]"
                            >
                              <Mail className="size-4 text-[#176B45]" />
                              সেন্ড ইমেইল
                            </DropdownMenuItem>

                            <DropdownMenuSeparator className="my-1.5 bg-[#EDF1EE]" />
                          </>
                        )}

                        <DropdownMenuItem
                          onClick={() => onToggleStatus(user)}
                          disabled={isSending}
                          className="cursor-pointer gap-2 rounded-lg px-2.5 py-2 text-sm text-[#435449] focus:bg-[#EAF3ED] focus:text-[#176B45]"
                        >
                          {user.status === "ACTIVE" ? (
                            <Ban className="size-4 text-amber-600" />
                          ) : (
                            <CheckCircle2 className="size-4 text-[#176B45]" />
                          )}
                          {user.status === "ACTIVE"
                            ? "অ্যাকাউন্ট ব্লক করুন"
                            : "অ্যাকাউন্ট আনব্লক করুন"}
                        </DropdownMenuItem>

                        <DropdownMenuItem
                          onClick={() => onDelete(user)}
                          className="cursor-pointer gap-2 rounded-lg px-2.5 py-2 text-sm text-red-600 focus:bg-red-50 focus:text-red-600"
                        >
                          <Trash2 className="size-4" />
                          অ্যাডমিন মুছে ফেলুন
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}
