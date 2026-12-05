"use client";

import { useState, type FormEvent } from "react";
import { Eye, EyeClosed, KeyRound, Lock } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "@/components/ui/toast";

import { useChangePassword } from "@/hooks";

type PasswordErrors = {
  oldPassword?: string;
  newPassword?: string;
  confirmNewPassword?: string;
};

const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 64;

function getErrorMessage(error: unknown) {
  const err = error as {
    data?: { message?: string };
    message?: string;
  };

  const message = err?.data?.message || err?.message || "";

  if (message.includes("Current password is incorrect")) {
    return "পুরনো পাসওয়ার্ড সঠিক নয়।";
  }

  if (message.includes("different from current password")) {
    return "নতুন পাসওয়ার্ড পুরনো পাসওয়ার্ডের মতো হতে পারবে না।";
  }

  return (
    message ||
    "কিছু একটা সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
  );
}

function PasswordField({
  id,
  label,
  value,
  placeholder,
  autoComplete,
  error,
  show,
  onToggle,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  placeholder: string;
  autoComplete: string;
  error?: string;
  show: boolean;
  onToggle: () => void;
  onChange: (value: string) => void;
}) {
  return (
    <Field data-invalid={Boolean(error)} className="gap-1.5">
      <FieldLabel
        htmlFor={id}
        className="text-sm font-semibold text-[#26352d]"
      >
        {label}
      </FieldLabel>

      <div className="relative">
        <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#68766d]" />

        <Input
          id={id}
          name={id}
          type={show ? "text" : "password"}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          className="h-11 border-[#dce5de] bg-[#f9fbf9] pl-9 pr-10 text-sm transition focus-visible:border-[#176B45] focus-visible:bg-white focus-visible:ring-[#176B45]/20"
        />

        <button
          type="button"
          onClick={onToggle}
          aria-label={show ? "পাসওয়ার্ড লুকান" : "পাসওয়ার্ড দেখুন"}
          className="absolute right-2.5 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded text-[#68766d] transition hover:bg-[#eaf1ec] hover:text-[#176B45]"
        >
          {show ? (
            <EyeClosed className="size-4" />
          ) : (
            <Eye className="size-4" />
          )}
        </button>
      </div>

      {error ? <FieldError errors={[{ message: error }]} /> : null}
    </Field>
  );
}

export default function PasswordSettingsCard() {
  const changePassword = useChangePassword();

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmNewPassword, setConfirmNewPassword] = useState("");

  const [showOldPassword, setShowOldPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [errors, setErrors] = useState<PasswordErrors>({});

  const resetFields = () => {
    setOldPassword("");
    setNewPassword("");
    setConfirmNewPassword("");
    setShowOldPassword(false);
    setShowNewPassword(false);
    setShowConfirmPassword(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: PasswordErrors = {};

    if (!oldPassword) {
      nextErrors.oldPassword = "পুরনো পাসওয়ার্ড লিখুন।";
    }

    if (!newPassword) {
      nextErrors.newPassword = "নতুন পাসওয়ার্ড লিখুন।";
    } else if (newPassword.length < MIN_PASSWORD_LENGTH) {
      nextErrors.newPassword = `নতুন পাসওয়ার্ড কমপক্ষে ${MIN_PASSWORD_LENGTH} অক্ষরের হতে হবে।`;
    } else if (newPassword.length > MAX_PASSWORD_LENGTH) {
      nextErrors.newPassword = `নতুন পাসওয়ার্ড ${MAX_PASSWORD_LENGTH} অক্ষরের বেশি হতে পারবে না।`;
    } else if (newPassword === oldPassword) {
      nextErrors.newPassword =
        "নতুন পাসওয়ার্ড পুরনো পাসওয়ার্ডের মতো হতে পারবে না।";
    }

    if (!confirmNewPassword) {
      nextErrors.confirmNewPassword = "নতুন পাসওয়ার্ড আবার লিখুন।";
    } else if (newPassword !== confirmNewPassword) {
      nextErrors.confirmNewPassword =
        "নতুন পাসওয়ার্ড এবং নিশ্চিতকরণ পাসওয়ার্ড মিলছে না।";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});

    changePassword.mutate(
      {
        oldPassword,
        newPassword,
        confirmNewPassword,
      },
      {
        onSuccess: () => {
          toast.add({
            title: "পাসওয়ার্ড আপডেট হয়েছে",
            description: "আপনার পাসওয়ার্ড সফলভাবে পরিবর্তন করা হয়েছে।",
            type: "success",
          });

          resetFields();
        },
        onError: (error) => {
          toast.add({
            title: "পাসওয়ার্ড আপডেট ব্যর্থ হয়েছে",
            description: getErrorMessage(error),
            type: "error",
          });
        },
      },
    );
  };

  return (
    <Card className="border border-[#E7ECE8] bg-white ring-0">
      <CardHeader className="border-b border-[#E9EEEA]">
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#E8F3EC] text-[#176B45]">
            <KeyRound className="size-5" />
          </span>

          <div>
            <CardTitle className="text-[#20372A]">পাসওয়ার্ড পরিবর্তন</CardTitle>

            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              নিরাপত্তার জন্য নিয়মিত পাসওয়ার্ড পরিবর্তন করুন।
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-5">
        <form onSubmit={handleSubmit} className="space-y-5">
          <PasswordField
            id="oldPassword"
            label="ওল্ড পাসওয়ার্ড"
            value={oldPassword}
            placeholder="পুরনো পাসওয়ার্ড লিখুন"
            autoComplete="current-password"
            error={errors.oldPassword}
            show={showOldPassword}
            onToggle={() => setShowOldPassword((previous) => !previous)}
            onChange={(value) => {
              setOldPassword(value);
              setErrors((previous) => ({ ...previous, oldPassword: undefined }));
            }}
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <PasswordField
                id="newPassword"
                label="নিউ পাসওয়ার্ড"
                value={newPassword}
                placeholder="নতুন পাসওয়ার্ড লিখুন"
                autoComplete="new-password"
                error={errors.newPassword}
                show={showNewPassword}
                onToggle={() => setShowNewPassword((previous) => !previous)}
                onChange={(value) => {
                  setNewPassword(value);
                  setErrors((previous) => ({
                    ...previous,
                    newPassword: undefined,
                  }));
                }}
              />

              <FieldDescription className="text-xs">
                কমপক্ষে {MIN_PASSWORD_LENGTH} অক্ষরের পাসওয়ার্ড দিন।
              </FieldDescription>
            </div>

            <PasswordField
              id="confirmNewPassword"
              label="নিউ পাসওয়ার্ড নিশ্চিত করুন"
              value={confirmNewPassword}
              placeholder="নতুন পাসওয়ার্ড আবার লিখুন"
              autoComplete="new-password"
              error={errors.confirmNewPassword}
              show={showConfirmPassword}
              onToggle={() => setShowConfirmPassword((previous) => !previous)}
              onChange={(value) => {
                setConfirmNewPassword(value);
                setErrors((previous) => ({
                  ...previous,
                  confirmNewPassword: undefined,
                }));
              }}
            />
          </div>

          <div className="flex justify-end border-t border-[#E9EEEA] pt-4">
            <Button
              type="submit"
              disabled={changePassword.isPending}
              className="h-10 bg-[#176B45] px-5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#104B34] disabled:opacity-60"
            >
              {changePassword.isPending ? (
                <>
                  <Spinner /> আপডেট হচ্ছে...
                </>
              ) : (
                "পাসওয়ার্ড আপডেট করুন"
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
