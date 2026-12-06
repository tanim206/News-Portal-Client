"use client";

import { AlertTriangle, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { useDeleteAdminUser } from "@/hooks";

import type { IUser } from "@/types";

interface DeleteAdminDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: IUser | null;
}

export function DeleteAdminDialog({
  open,
  onOpenChange,
  user,
}: DeleteAdminDialogProps) {
  const { mutate: deleteAdmin, isPending } = useDeleteAdminUser();

  if (!user) return null;

  const handleDelete = () => {
    if (isPending) return;

    deleteAdmin(user.userId, {
      onSuccess: () => onOpenChange(false),
    });
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="rounded-2xl">
        <div className="flex items-start gap-4">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-red-50">
            <AlertTriangle className="size-5 text-red-600" />
          </div>

          <div className="space-y-2">
            <AlertDialogTitle>অ্যাডমিন মুছে ফেলবেন?</AlertDialogTitle>

            <AlertDialogDescription>
              <span className="font-medium text-foreground">{user.fullName}</span>{" "}
              ({user.email}) অ্যাকাউন্টটি স্থায়ীভাবে মুছে ফেলা হবে। এই কাজটি
              ফিরিয়ে আনা যাবে না।
            </AlertDialogDescription>
          </div>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isPending}
          >
            বাতিল
          </Button>

          <Button
            type="button"
            onClick={handleDelete}
            disabled={isPending}
            className="gap-2 bg-red-600 text-white hover:bg-red-700"
          >
            {isPending ? <Spinner /> : <Trash2 className="size-4" />}
            মুছে ফেলুন
          </Button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
