"use client";

import { BadgeCheck, Ban, Clock3, Mail, UserCheck } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import type { IAdminInvitation } from "@/types";

interface InvitationsCardProps {
  invitations: IAdminInvitation[];
  confirmingEmail?: string | null;
  onConfirm: (invitation: IAdminInvitation) => void;
  onCancel: (invitation: IAdminInvitation) => void;
}

function formatDate(value: string | null | undefined): string {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return date.toLocaleDateString("bn-BD", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function InvitationsCard({
  invitations,
  confirmingEmail,
  onConfirm,
  onCancel,
}: InvitationsCardProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#DCE7DF] bg-white shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EDF1EE] bg-[#F7FAF8] px-6 py-4">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-lg bg-[#E1EDE5] text-[#176B45]">
            <Mail className="size-4.5" />
          </div>

          <div>
            <h2 className="font-semibold text-[#173B2A]">আমন্ত্রণসমূহ</h2>

            <p className="text-xs text-muted-foreground">
              আমন্ত্রণটি ৩ দিন পর্যন্ত কার্যকর থাকে
            </p>
          </div>
        </div>

        <Badge variant="outline" className="border-[#E1EDE5] text-[#435449]">
          মোট {invitations.length}টি
        </Badge>
      </div>

      {invitations.length === 0 ? (
        <div className="flex flex-col items-center gap-2 px-6 py-10 text-center">
          <UserCheck className="size-6 text-[#176B45]/60" />

          <p className="text-sm font-medium text-[#435449]">
            কোনো আমন্ত্রণ নেই
          </p>

          <p className="text-xs text-muted-foreground">
            নতুন অ্যাডমিন আমন্ত্রণ করলে এখানে দেখা যাবে।
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <Table className="min-w-[760px]">
            <TableHeader>
              <TableRow className="border-[#E5ECE7] hover:bg-transparent">
                <TableCell header className="pl-6 text-[#435449]">
                  ইমেইল ও নাম
                </TableCell>
                <TableCell header className="text-[#435449]">
                  অবস্থা
                </TableCell>
                <TableCell header className="text-[#435449]">
                  আমন্ত্রক
                </TableCell>
                <TableCell header className="text-[#435449]">
                  মেয়াদ
                </TableCell>
                <TableCell header className="pr-6 text-right text-[#435449]">
                  অ্যাকশন
                </TableCell>
              </TableRow>
            </TableHeader>

            <TableBody>
              {invitations.map((invitation) => {
                const isAccepted = invitation.status === "ACCEPTED";
                const isConfirming = confirmingEmail === invitation.email;
                const isExpired =
                  new Date(invitation.expiresAt).getTime() <= Date.now();

                return (
                  <TableRow
                    key={`${invitation.email}-${invitation.token}`}
                    className="border-[#EDF1EE]"
                  >
                    <TableCell className="pl-6 align-top">
                      <p className="font-medium text-[#173B2A]">
                        {invitation.fullName || "—"}
                      </p>

                      <p className="break-all text-sm text-muted-foreground">
                        {invitation.email}
                      </p>
                    </TableCell>

                    <TableCell className="align-top">
                      <Badge
                        variant={isAccepted ? "success" : "warning"}
                        className="text-[11px]"
                      >
                        {isAccepted ? "গ্রহণকৃত" : "প্রতীক্ষমাণ"}
                      </Badge>

                      <p className="mt-1.5 text-xs text-muted-foreground">
                        {isAccepted
                          ? `গ্রহণ: ${formatDate(invitation.acceptedAt)}`
                          : "লিংকে ক্লিক করার অপেক্ষায়"}
                      </p>
                    </TableCell>

                    <TableCell className="align-top text-sm text-[#435449]">
                      {invitation.invitedBy?.fullName ||
                        invitation.invitedBy?.email ||
                        "—"}
                    </TableCell>

                    <TableCell className="align-top">
                      <p className="flex items-center gap-1.5 text-sm text-[#435449]">
                        <Clock3
                          className={`size-4 ${isExpired ? "text-red-500" : "text-amber-600"}`}
                        />
                        {formatDate(invitation.expiresAt)}
                      </p>

                      {isExpired && (
                        <p className="mt-1 text-xs text-red-600">মেয়াদোত্তীর্ণ</p>
                      )}
                    </TableCell>

                    <TableCell className="pr-6 align-top">
                      <div className="flex flex-wrap justify-end gap-2">
                        {isAccepted ? (
                          <Button
                            type="button"
                            size="sm"
                            onClick={() => onConfirm(invitation)}
                            disabled={isConfirming}
                            className="h-8 gap-1.5 bg-[#176B45] text-white hover:bg-[#145C40]"
                          >
                            {isConfirming ? (
                              <Spinner />
                            ) : (
                              <BadgeCheck className="size-3.5" />
                            )}
                            অ্যাডমিন হিসেবে নিশ্চিত করুন
                          </Button>
                        ) : (
                          <span className="inline-flex h-8 items-center rounded-lg border border-dashed border-[#DCE7DF] px-3 text-xs text-muted-foreground">
                            অপেক্ষমাণ
                          </span>
                        )}

                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => onCancel(invitation)}
                          disabled={isConfirming}
                          className="h-8 gap-1.5 border-red-200 text-red-600 hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                        >
                          <Ban className="size-3.5" />
                          বাতিল করুন
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
