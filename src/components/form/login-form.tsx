"use client";

import { useForm } from "@tanstack/react-form";
import { useQueryClient } from "@tanstack/react-query";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "../ui/field";

import { useState } from "react";
import {
  Eye,
  EyeClosed,
  Lock,
  Mail,
  Newspaper,
  ShieldCheck,
} from "lucide-react";
import { useLogin } from "@/hooks";
import { useRouter } from "next/navigation";
import { toast } from "../ui/toast";
import { Spinner } from "../ui/spinner";
import { loginSchema } from "@/validation";

const DEFAULT_ADMIN_REDIRECT = "/administrator";

const resolveAdminRedirect = () => {
  if (typeof window === "undefined") {
    return DEFAULT_ADMIN_REDIRECT;
  }

  const callbackUrl = new URLSearchParams(window.location.search).get(
    "callbackUrl",
  );

  if (
    !callbackUrl ||
    !callbackUrl.startsWith("/") ||
    callbackUrl.startsWith("//") ||
    callbackUrl.includes("\\")
  ) {
    return DEFAULT_ADMIN_REDIRECT;
  }

  return callbackUrl;
};

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const queryClient = useQueryClient();

  const { mutate: login, isPending: loginPending } = useLogin();

  const form = useForm({
    defaultValues: {
      // email: "mdtanim.dev@gmail.com",
      // password: "SuperAdmin123@@@@@@@",
      email: "",
      password: "",
    },
    validators: {
      onSubmit: loginSchema,
    },
    onSubmit: ({ value }) => {
      const loginData = {
        email: value.email,
        password: value.password,
      };

      login(loginData, {
        onSuccess: () => {
          toast.add({
            title: "লগইন সফল হয়েছে",
            description: "সকলবার্তা অ্যাডমিন প্যানেলে আপনাকে স্বাগতম",
            type: "success",
          });

          queryClient.invalidateQueries({
            queryKey: ["user"],
            refetchType: "all",
          });

          router.replace(resolveAdminRedirect());
          router.refresh();
        },

        onError: (err) => {
          toast.add({
            title: "লগইন ব্যর্থ হয়েছে",
            description:
              err.message ||
              "কিছু একটা সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।",
            type: "error",
          });
        },
      });
    },
  });

  return (
    <div className="w-full max-w-md rounded-xl border border-[#dfe7e0] bg-white p-6 shadow-sm sm:p-8">
      {/* Top Accent Bar */}
      <div className="mx-auto mb-4 h-1.5 w-14 rounded-full bg-[#F5C542]" />

      {/* Header */}
      <div className="flex flex-col items-center gap-2 text-center">
        <div className="flex size-12 items-center justify-center rounded-lg bg-[#176B45] text-white shadow-xs">
          <Newspaper className="size-6" />
        </div>

        <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#172D24]">
          আপনার অ্যাকাউন্টে লগইন করুন
        </h1>

        <p className="text-balance text-sm text-[#68766d]">
          অ্যাকাউন্টে প্রবেশ করতে নিচে আপনার ইমেইল ও পাসওয়ার্ড লিখুন
        </p>
      </div>

      {/* Form */}
      <form
        className="mt-6"
        onSubmit={(e) => {
          e.preventDefault();
          form.handleSubmit();
        }}
      >
        <FieldGroup className="gap-4">
          <form.Field name="email">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;

              return (
                <Field data-invalid={isInvalid} className="gap-1.5">
                  <FieldLabel
                    htmlFor={field.name}
                    className="text-sm font-semibold text-[#26352d]"
                  >
                    ইমেইল ঠিকানা
                  </FieldLabel>

                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#68766d]" />
                    <Input
                      id={field.name}
                      name={field.name}
                      placeholder="আপনার ইমেইল ঠিকানা লিখুন"
                      onChange={(e) => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                      value={field.state.value}
                      autoComplete="off"
                      aria-invalid={isInvalid}
                      className="h-11 border-[#dce5de] bg-[#f9fbf9] pl-9 text-sm transition focus-visible:border-[#176B45] focus-visible:bg-white focus-visible:ring-[#176B45]/20"
                    />
                  </div>

                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>

          <form.Field name="password">
            {(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;

              return (
                <Field data-invalid={isInvalid} className="gap-1.5">
                  <FieldLabel
                    htmlFor={field.name}
                    className="text-sm font-semibold text-[#26352d]"
                  >
                    পাসওয়ার্ড
                  </FieldLabel>

                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#68766d]" />
                    <Input
                      id={field.name}
                      name={field.name}
                      type={showPassword ? "text" : "password"}
                      placeholder="আপনার পাসওয়ার্ড লিখুন"
                      onChange={(e) => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                      value={field.state.value}
                      autoComplete="off"
                      aria-invalid={isInvalid}
                      className="h-11 border-[#dce5de] bg-[#f9fbf9] pl-9 pr-10 text-sm transition focus-visible:border-[#176B45] focus-visible:bg-white focus-visible:ring-[#176B45]/20"
                    />
                    <button
                      aria-label={
                        showPassword ? "পাসওয়ার্ড লুকান" : "পাসওয়ার্ড দেখুন"
                      }
                      className="absolute right-2.5 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded text-[#68766d] transition hover:bg-[#eaf1ec] hover:text-[#176B45]"
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                    >
                      {showPassword ? (
                        <EyeClosed className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </button>
                  </div>

                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          </form.Field>

          <Button
            disabled={loginPending}
            type="submit"
            className="mt-2 h-11 w-full bg-[#176B45] text-sm font-bold text-white shadow-xs transition hover:bg-[#104B34] disabled:opacity-60"
          >
            {loginPending ? (
              <>
                <Spinner /> লগইন হচ্ছে...
              </>
            ) : (
              "লগইন করুন"
            )}
          </Button>
        </FieldGroup>
      </form>

      {/* Footer Note */}
      <div className="mt-6 flex items-center justify-center gap-1.5 border-t border-[#dfe7e0] pt-4 text-xs text-[#68766d]">
        <ShieldCheck className="size-4 shrink-0 text-[#176B45]" />
        <span>নিরাপদ অ্যাডমিন অ্যাক্সেস • সংবা
          দচিত্র</span>
      </div>
    </div>
  );
}
