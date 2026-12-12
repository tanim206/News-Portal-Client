"use client";

import { Ban, MailWarning, X, ShieldAlert, Mail } from "lucide-react";

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

import { useCancelInvitation } from "@/hooks";

import type { IAdminInvitation } from "@/types";

interface CancelInvitationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  invitation: IAdminInvitation | null;
}

export function CancelInvitationDialog({
  open,
  onOpenChange,
  invitation,
}: CancelInvitationDialogProps) {
  const { mutate: cancelInvitation, isPending } = useCancelInvitation();

  if (!invitation) return null;

  const handleCancel = () => {
    if (isPending) return;

    cancelInvitation(invitation.email, {
      onSuccess: () => onOpenChange(false),
    });
  };

  const isAccepted = invitation.status === "ACCEPTED";

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="max-w-[440px] overflow-hidden rounded-2xl border border-[#E5EBE6] bg-white p-0 shadow-[0_20px_70px_rgba(20,50,30,0.16)]">
        {/* Header */}
        <div className="relative border-b border-[#EDF1ED] bg-[#FAFCFA] px-6 pb-5 pt-6">
          <button
            type="button"
            aria-label="বন্ধ করুন"
            onClick={() => onOpenChange(false)}
            disabled={isPending}
            className="absolute right-4 top-4 flex size-8 items-center justify-center rounded-lg text-[#89958D] transition hover:bg-[#EAF0EB] hover:text-[#173B2A] disabled:opacity-50"
          >
            <X className="size-4" />
          </button>

          <div className="flex size-12 items-center justify-center rounded-2xl border border-amber-100 bg-amber-50">
            <MailWarning className="size-5 text-amber-600" />
          </div>

          <div className="mt-4 space-y-1.5">
            <AlertDialogTitle className="text-lg font-bold tracking-tight text-[#173B2A]">
              আমন্ত্রণ বাতিল করবেন?
            </AlertDialogTitle>

            <p className="text-xs leading-5 text-[#89958D]">
              এই আমন্ত্রণটি বাতিল করলে সংশ্লিষ্ট ব্যক্তির অ্যাডমিন অ্যাক্সেস
              প্রক্রিয়া বন্ধ হয়ে যাবে।
            </p>
          </div>
        </div>

        {/* Invitation Information */}
        <div className="space-y-4 px-6 py-5">
          <div className="rounded-xl border border-[#E5EBE6] bg-[#FAFCFA] p-4">
            <div className="flex items-center gap-3">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF2EC] text-[#176B45]">
                <Mail className="size-5" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-[#173B2A]">
                  {invitation.fullName || "নাম উল্লেখ নেই"}
                </p>

                <p className="mt-1 truncate text-xs text-[#89958D]">
                  {invitation.email}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between border-t border-[#E5EBE6] pt-3">
              <span className="text-xs text-[#89958D]">আমন্ত্রণের অবস্থা</span>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                  isAccepted
                    ? "bg-[#EAF2EC] text-[#176B45]"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                <span
                  className={`size-1.5 rounded-full ${
                    isAccepted ? "bg-[#268653]" : "bg-amber-500"
                  }`}
                />

                {isAccepted ? "গৃহীত" : "অপেক্ষমাণ"}
              </span>
            </div>
          </div>

          {/* Warning */}
          <div className="flex items-start gap-3 rounded-xl border border-red-100 bg-red-50/60 p-3.5">
            <ShieldAlert className="mt-0.5 size-4 shrink-0 text-red-600" />

            <AlertDialogDescription className="text-xs leading-5 text-red-800">
              {isAccepted
                ? "এই আমন্ত্রণ বাতিল করলে পূর্বে পাঠানো গ্রহণ লিংকটি আর কার্যকর থাকবে না।"
                : "আমন্ত্রণ বাতিল হলে ইমেইলের গ্রহণ লিংকটি আর কাজ করবে না এবং এই আমন্ত্রণের মাধ্যমে অ্যাডমিন হিসেবে যুক্ত হওয়া যাবে না।"}
            </AlertDialogDescription>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col-reverse gap-2 border-t border-[#EDF1ED] bg-[#FAFCFA] px-6 py-4 sm:flex-row sm:justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isPending}
            className="h-10 rounded-xl border-[#DCE6DE] px-5 text-xs font-semibold text-[#52645A] hover:bg-[#EDF2EE]"
          >
            ফিরে যান
          </Button>

          <Button
            type="button"
            onClick={handleCancel}
            disabled={isPending}
            className="h-10 gap-2 rounded-xl bg-[#C83F35] px-5 text-xs font-semibold text-white shadow-sm hover:bg-[#AD3029] disabled:opacity-60"
          >
            {isPending ? (
              <>
                <Spinner />
                বাতিল করা হচ্ছে...
              </>
            ) : (
              <>
                <Ban className="size-4" />
                আমন্ত্রণ বাতিল করুন
              </>
            )}
          </Button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
