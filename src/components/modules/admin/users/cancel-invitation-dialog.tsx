"use client";

import { Ban, MailWarning, X } from "lucide-react";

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
      <AlertDialogContent className="rounded-2xl">
        <div className="flex items-start gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-amber-50">
            <MailWarning className="size-5 text-amber-600" />
          </div>

          <div className="space-y-2">
            <AlertDialogTitle>আমন্ত্রণটি বাতিল করবেন?</AlertDialogTitle>

            <AlertDialogDescription>
              <span className="font-medium text-foreground">
                {invitation.fullName || "—"}
              </span>{" "}
              ({invitation.email}) — {isAccepted ? "গ্রহণকৃত" : "প্রতীক্ষমাণ"}{" "}
              আমন্ত্রণটি বাতিল হলে ইমেইলের গ্রহণ লিংকটি আর কাজ করবে না এবং
              অ্যাডমিন হিসেবে তৈরি করা যাবে না।
            </AlertDialogDescription>
          </div>

          <button
            type="button"
            aria-label="বন্ধ করুন"
            onClick={() => onOpenChange(false)}
            className="ml-auto shrink-0 rounded-lg p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isPending}
          >
            থাকুন
          </Button>

          <Button
            type="button"
            onClick={handleCancel}
            disabled={isPending}
            className="gap-2 bg-red-600 text-white hover:bg-red-700"
          >
            {isPending ? <Spinner /> : <Ban className="size-4" />}
            বাতিল করুন
          </Button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
