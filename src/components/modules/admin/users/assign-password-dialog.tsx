"use client";

import { useEffect, useState } from "react";

import { Eye, EyeClosed, KeyRound, Mail, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

import { useSendAdminCredentials, useSetAdminPassword } from "@/hooks";

import type { IUser } from "@/types";

export type AssignPasswordMode = "set" | "email";

interface AssignPasswordDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user: IUser | null;
  mode: AssignPasswordMode;
}

const MIN_PASSWORD_LENGTH = 8;

export function AssignPasswordDialog({
  open,
  onOpenChange,
  user,
  mode,
}: AssignPasswordDialogProps) {
  const setPassword = useSetAdminPassword();
  const sendCredentials = useSendAdminCredentials();

  const [password, setPasswordValue] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isPending = setPassword.isPending || sendCredentials.isPending;

  useEffect(() => {
    if (open) return;

    setPasswordValue("");
    setConfirmPassword("");
    setShowPassword(false);
    setError(null);
  }, [open]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!user) return;

    if (password.length < MIN_PASSWORD_LENGTH) {
      setError(`পাসওয়ার্ড কমপক্ষে ${MIN_PASSWORD_LENGTH} অক্ষরের হতে হবে।`);
      return;
    }

    if (password !== confirmPassword) {
      setError("পাসওয়ার্ড দুটি মিলছে না।");
      return;
    }

    setError(null);

    const payload = { userId: user.userId, password };

    const onSuccess = () => onOpenChange(false);

    const onError = (err: unknown) => {
      const data = (err as { data?: { message?: string } })?.data;
      setError(data?.message || "কাজটি সম্পন্ন হয়নি। আবার চেষ্টা করুন।");
    };

    if (mode === "email") {
      sendCredentials.mutate(payload, { onSuccess, onError });
      return;
    }

    setPassword.mutate(payload, { onSuccess, onError });
  };

  const isEmailMode = mode === "email";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md rounded-2xl p-0">
        <div className="rounded-t-2xl bg-gradient-to-r from-[#104B34] to-[#176B45] px-6 py-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <DialogTitle className="text-white">
                {isEmailMode
                  ? "পাসওয়ার্ড সেট করে ইমেইল পাঠান"
                  : "পাসওয়ার্ড অ্যাসাইন করুন"}
              </DialogTitle>

              <DialogDescription className="mt-1 text-sm text-[#CFE3D7]">
                {user?.fullName} ({user?.email})
              </DialogDescription>
            </div>

            <button
              type="button"
              aria-label="বন্ধ করুন"
              onClick={() => onOpenChange(false)}
              className="rounded-lg p-1.5 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 pb-6 pt-5">
          <div className="space-y-1.5">
            <Label htmlFor="admin-password">নতুন পাসওয়ার্ড *</Label>

            <div className="relative">
              <Input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(event) => setPasswordValue(event.target.value)}
                placeholder="কমপক্ষে ৮ অক্ষর"
                className="pr-10"
                disabled={isPending}
                autoComplete="new-password"
              />

              <button
                type="button"
                aria-label={
                  showPassword ? "পাসওয়ার্ড লুকান" : "পাসওয়ার্ড দেখুন"
                }
                onClick={() => setShowPassword((value) => !value)}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground transition-colors hover:text-foreground"
              >
                {showPassword ? (
                  <EyeClosed className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="admin-confirm-password">পাসওয়ার্ড আবার লিখুন *</Label>

            <Input
              id="admin-confirm-password"
              type={showPassword ? "text" : "password"}
              required
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              placeholder="পাসওয়ার্ড নিশ্চিত করুন"
              disabled={isPending}
              autoComplete="new-password"
            />
          </div>

          {error && <p className="text-xs text-red-600">{error}</p>}

          <div className="rounded-xl border border-[#E1EDE5] bg-[#F1F7F3] p-3 text-xs leading-6 text-[#435449]">
            {isEmailMode ? (
              <>
                পাসওয়ার্ড সেট হলে লগইন ইমেইল, পাসওয়ার্ড ও লগইন লিংকসহ একটি{" "}
                <strong>ইমেইল</strong> পাঠানো হবে।
              </>
            ) : (
              <>
                পাসওয়ার্ডটি নিরাপদভাবে সংরক্ষিত হবে। প্রয়োজনে পরে সুপার অ্যাডমিন
                থেকে আবার পরিবর্তন করা যাবে।
              </>
            )}
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isPending}
            >
              বাতিল
            </Button>

            <Button
              type="submit"
              disabled={isPending}
              className="gap-2 bg-[#176B45] text-white hover:bg-[#145C40]"
            >
              {isPending ? (
                <Spinner />
              ) : isEmailMode ? (
                <Mail className="size-4" />
              ) : (
                <KeyRound className="size-4" />
              )}
              {isEmailMode ? "সেন্ড ইমেইল" : "পাসওয়ার্ড সেট করুন"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
