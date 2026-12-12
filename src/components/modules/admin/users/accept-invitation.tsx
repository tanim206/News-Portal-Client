"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

import {
  ArrowRight,
  CheckCircle2,
  MailCheck,
  Newspaper,
  XCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

import { useAcceptInvitation } from "@/hooks";

type AcceptState = "idle" | "loading" | "success" | "error";

export default function AcceptInvitation() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const { mutate: acceptInvitation, isPending } = useAcceptInvitation();

  const [state, setState] = useState<AcceptState>("idle");
  const [message, setMessage] = useState<string>("");
  const requestedRef = useRef(false);

  useEffect(() => {
    if (!token || requestedRef.current) return;

    requestedRef.current = true;
    setState("loading");

    acceptInvitation(token, {
      onSuccess: (res) => {
        setState("success");
        setMessage(res.message);
      },
      onError: (err) => {
        const data = (err as { data?: { message?: string } })?.data;

        setState("error");
        setMessage(
          data?.message ||
            "আমন্ত্রণটি গ্রহণ করা যায়নি। অনুগ্রহ করে আবার চেষ্টা করুন।",
        );
      },
    });
  }, [token, acceptInvitation]);

  const isLoading = isPending || state === "loading";

  return (
    <div className="mx-auto w-full max-w-lg rounded-2xl border border-[#DCE7DF] bg-white p-7 shadow-sm">
      <div className="flex items-center gap-2.5">
        <span className="inline-flex size-9 items-center justify-center rounded-lg bg-[#176B45] text-white">
          <Newspaper className="size-5" />
        </span>

        <span className="text-sm font-semibold tracking-wide text-[#176B45]">
          NEWS PORTAL
        </span>
      </div>

      <div className="mt-6 flex flex-col items-center text-center">
        <span
          className={`flex size-14 items-center justify-center rounded-full ${
            state === "error"
              ? "bg-red-50 text-red-600"
              : state === "success"
                ? "bg-emerald-50 text-emerald-600"
                : "bg-[#F1F7F3] text-[#176B45]"
          }`}
        >
          {isLoading ? (
            <Spinner className="size-6" />
          ) : state === "error" ? (
            <XCircle className="size-7" />
          ) : state === "success" ? (
            <CheckCircle2 className="size-7" />
          ) : (
            <MailCheck className="size-7" />
          )}
        </span>

        <h1 className="mt-4 text-xl font-semibold text-[#173B2A]">
          {isLoading
            ? "আমন্ত্রণ যাচাই হচ্ছে..."
            : state === "success"
              ? "আমন্ত্রণ গ্রহণ হয়েছে"
              : state === "error"
                ? "আমন্ত্রণ গ্রহণ করা যায়নি"
                : "আমন্ত্রণ গ্রহণ"}
        </h1>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          {!token
            ? "আমন্ত্রণ লিংকে টোকেন পাওয়া যায়নি। ইমেইলের লিংকটি সম্পূর্ণ কপি করে আবার খুলুন।"
            : message ||
              "আমন্ত্রণটি গ্রহণ করা হচ্ছে। অনুগ্রহ করে একটু অপেক্ষা করুন..."}
        </p>

        {state === "success" && (
          <div className="mt-4 w-full rounded-xl border border-[#E1EDE5] bg-[#F1F7F3] p-4 text-left text-sm leading-6 text-[#435449]">
            আপনার আমন্ত্রণটি এখন <strong>সুপার অ্যাডমিনের নিশ্চিতকরণের</strong>{" "}
            জন্য প্রস্তুত। নিশ্চিত হলে লগইন ইমেইল ও পাসওয়ার্ডসহ একটি ইমেইল
            পাবেন।
          </div>
        )}

        {state === "error" && (
          <div className="mt-4 w-full rounded-xl border border-red-100 bg-red-50 p-4 text-left text-sm leading-6 text-red-700">
            {message}
          </div>
        )}
      </div>

      <div className="mt-7 flex flex-col gap-2">
        <Link href="/secret-login">
          <Button
            type="button"
            className="w-full gap-2 bg-[#176B45] text-white hover:bg-[#145C40]"
          >
            লগইন পোর্টালে যান
            <ArrowRight className="size-4" />
          </Button>
        </Link>

        <Link href="/">
          <Button type="button" variant="outline" className="w-full">
            হোম পেজে ফিরুন
          </Button>
        </Link>
      </div>

      <p className="mt-5 text-center text-xs leading-5 text-muted-foreground">
        আমন্ত্রণটি ৩ দিনের মধ্যে গ্রহণ করতে হবে। মেয়াদোত্তীর্ণ হলে নতুন
        আমন্ত্রণের জন্য অনুরোধ করুন।
      </p>
    </div>
  );
}
