"use client";

import { useEffect, useState } from "react";

import { Mail, Send, X } from "lucide-react";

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

import { useInviteAdmin } from "@/hooks";

interface InviteAdminDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function InviteAdminDialog({
  open,
  onOpenChange,
}: InviteAdminDialogProps) {
  const { mutate: invite, isPending } = useInviteAdmin();

  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) return;

    setEmail("");
    setFullName("");
    setError(null);
  }, [open]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedEmail) {
      setError("ইমেইল ঠিকানা লিখুন।");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("সঠিক ইমেইল ঠিকানা লিখুন।");
      return;
    }

    setError(null);

    invite(
      {
        email: trimmedEmail,
        fullName: fullName.trim() || undefined,
      },
      {
        onSuccess: () => {
          onOpenChange(false);
        },
        onError: (err) => {
          const data = (err as { data?: { message?: string } })?.data;
          setError(data?.message || "আমন্ত্রণ পাঠানো যায়নি। আবার চেষ্টা করুন।");
        },
      },
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md rounded-2xl p-0">
        <div className="rounded-t-2xl bg-gradient-to-r from-[#104B34] to-[#176B45] px-6 py-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <DialogTitle className="text-white">
                অ্যাডমিন আমন্ত্রণ করুন
              </DialogTitle>

              <DialogDescription className="mt-1 text-sm text-[#CFE3D7]">
                আমন্ত্রণ ইমেইল ৩ দিন পর্যন্ত কার্যকর থাকবে।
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
            <Label htmlFor="invite-full-name">পূর্ণ নাম (ঐচ্ছিক)</Label>

            <Input
              id="invite-full-name"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              placeholder="যেমন: রহিম উদ্দিন"
              disabled={isPending}
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="invite-email">ইমেইল ঠিকানা *</Label>

            <div className="relative">
              <Mail className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />

              <Input
                id="invite-email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="admin@example.com"
                className="pl-8"
                disabled={isPending}
              />
            </div>

            {error && <p className="text-xs text-red-600">{error}</p>}
          </div>

          <div className="rounded-xl border border-[#E1EDE5] bg-[#F1F7F3] p-3 text-xs leading-6 text-[#435449]">
            ইমেইলে একটি <strong>আমন্ত্রণ লিংক</strong> পাঠানো হবে। প্রাপক লিংকে
            ক্লিক করে আমন্ত্রণ গ্রহণ করলে সুপার অ্যাডমিন নিশ্চিতকরণের জন্য প্রস্তুত
            হবে।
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
              ) : (
                <Send className="size-4" />
              )}
              আমন্ত্রণ পাঠান
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
