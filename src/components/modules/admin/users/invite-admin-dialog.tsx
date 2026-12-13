"use client";

import { useEffect, useState } from "react";

import { Mail, Send, X, ShieldCheck, Clock3 } from "lucide-react";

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
    const trimmedName = fullName.trim();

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
        fullName: trimmedName || undefined,
      },
      {
        onSuccess: () => {
          onOpenChange(false);
        },
        onError: (err) => {
          const data = (err as { data?: { message?: string } })?.data;

          setError(
            data?.message || "আমন্ত্রণ পাঠানো যায়নি। আবার চেষ্টা করুন।",
          );
        },
      },
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="
          !fixed !left-1/2 !top-1/2
          !-translate-x-1/2 !-translate-y-1/2
          z-[100] grid w-[calc(100%-2rem)]
          max-w-[440px] gap-0 overflow-hidden
          rounded-2xl border border-[#E4EBE5]
          bg-white p-0 shadow-[0_25px_80px_rgba(0,0,0,0.20)]
          max-h-[90vh] overflow-y-auto
        "
      >
        {/* Dialog Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#104B34] via-[#176B45] to-[#1C7650] px-6 py-6 sm:px-7">
          {/* Decorative Elements */}
          <div className="pointer-events-none absolute -right-10 -top-16 size-44 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-3 -top-9 size-28 rounded-full border border-white/10" />

          <div className="relative flex items-start justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#F5C64A]">
                <Mail size={21} strokeWidth={1.8} />
              </div>

              <div>
                <DialogTitle className="text-lg font-bold tracking-tight text-white">
                  অ্যাডমিন আমন্ত্রণ করুন
                </DialogTitle>

                <DialogDescription className="mt-1.5 text-xs leading-5 text-[#D0E4D7]">
                  নতুন সদস্যকে আপনার নিউজ পোর্টালের অ্যাডমিন টিমে যুক্ত করুন।
                </DialogDescription>
              </div>
            </div>

            <button
              type="button"
              aria-label="বন্ধ করুন"
              onClick={() => onOpenChange(false)}
              disabled={isPending}
              className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white/80 transition hover:bg-white/20 hover:text-white disabled:opacity-50"
            >
              <X size={16} />
            </button>
          </div>

          <div className="relative mt-5 flex items-center gap-2 text-[11px] font-medium text-[#F5C64A]">
            <span className="size-1.5 rounded-full bg-[#F5C64A]" />
            নিরাপদ অ্যাডমিন আমন্ত্রণ ব্যবস্থা
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5 px-6 py-6 sm:px-7">
          {/* Full Name */}
          <div className="space-y-2">
            <Label
              htmlFor="invite-full-name"
              className="text-xs font-semibold text-[#34453A]"
            >
              পূর্ণ নাম
              <span className="ml-1 font-normal text-[#A0AAA2]">(ঐচ্ছিক)</span>
            </Label>

            <Input
              id="invite-full-name"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              placeholder="যেমন: রহিম উদ্দিন"
              disabled={isPending}
              className="h-11 rounded-xl border-[#E3EAE4] bg-[#FAFCFA] px-3 text-sm placeholder:text-[#A5AEA6] focus-visible:border-[#176B45] focus-visible:ring-[#176B45]/15"
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label
              htmlFor="invite-email"
              className="text-xs font-semibold text-[#34453A]"
            >
              ইমেইল ঠিকানা
              <span className="ml-1 text-red-500">*</span>
            </Label>

            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#8D9A90]" />

              <Input
                id="invite-email"
                type="email"
                required
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  if (error) setError(null);
                }}
                placeholder="admin@example.com"
                disabled={isPending}
                className={`h-11 rounded-xl bg-[#FAFCFA] pl-10 text-sm placeholder:text-[#A5AEA6] focus-visible:ring-[#176B45]/15 ${
                  error
                    ? "border-red-400 focus-visible:border-red-400"
                    : "border-[#E3EAE4] focus-visible:border-[#176B45]"
                }`}
              />
            </div>

            {error && (
              <p
                role="alert"
                className="flex items-start gap-1.5 text-xs text-red-600"
              >
                <span className="mt-0.5">!</span>
                {error}
              </p>
            )}
          </div>

          {/* Invitation Information */}
          <div className="rounded-xl border border-[#E1EDE5] bg-[#F3F8F4] p-4">
            <div className="flex items-start gap-3">
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#176B45] shadow-sm">
                <ShieldCheck size={18} />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-bold text-[#28543A]">
                  আমন্ত্রণের নিয়ম
                </p>

                <p className="mt-1 text-xs leading-6 text-[#65776A]">
                  নির্ধারিত ইমেইলে একটি আমন্ত্রণ লিংক পাঠানো হবে। প্রাপক লিংকটি
                  গ্রহণ করলে সুপার অ্যাডমিনের নিশ্চিতকরণের জন্য প্রস্তুত হবে।
                </p>

                <div className="mt-3 flex items-center gap-2 border-t border-[#DFEAE1] pt-3 text-[11px] font-semibold text-[#176B45]">
                  <Clock3 size={14} />
                  আমন্ত্রণের মেয়াদ ৩ দিন
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isPending}
              className="h-10 rounded-xl border-[#E2E9E3] px-5 text-xs font-semibold text-[#647067] hover:bg-[#F5F7F5]"
            >
              বাতিল করুন
            </Button>

            <Button
              type="submit"
              disabled={isPending}
              className="h-10 gap-2 rounded-xl bg-[#176B45] px-5 text-xs font-bold text-white shadow-sm transition hover:bg-[#145C40] disabled:opacity-60"
            >
              {isPending ? (
                <>
                  <Spinner />
                  পাঠানো হচ্ছে...
                </>
              ) : (
                <>
                  <Send size={15} />
                  আমন্ত্রণ পাঠান
                </>
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
