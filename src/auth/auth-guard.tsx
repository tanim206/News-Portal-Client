"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";

import { useGetMe } from "@/hooks";
import AuthLoading from "./auth-loading";

export default function AuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { data, isPending, isError } = useGetMe();

  const user = data?.data;
  const isAuthenticated = !isError && Boolean(user);

  useEffect(() => {
    if (!isPending && !isAuthenticated) {
      router.replace("/");
    }
  }, [isPending, isAuthenticated, router]);

  if (isPending) {
    return <AuthLoading />;
  }

  if (!isAuthenticated) {
    return <AuthLoading label="হোম পেজে পাঠানো হচ্ছে..." />;
  }

  return <div className="px-4">{children}</div>;
}
