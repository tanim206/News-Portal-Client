"use client";

import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { Camera, Info, Mail, Trash2, User } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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

import { useGetMe, useUpdateProfile } from "@/hooks";

const MAX_AVATAR_SIZE = 5 * 1024 * 1024;

function getInitials(name?: string | null) {
  if (!name?.trim()) return "AD";

  return name.trim().substring(0, 2).toUpperCase();
}

function getErrorMessage(error: unknown) {
  const err = error as {
    data?: { message?: string };
    message?: string;
  };

  return (
    err?.data?.message ||
    err?.message ||
    "কিছু একটা সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।"
  );
}

export default function ProfileSettingsCard() {
  const { data, isPending } = useGetMe();
  const user = data?.data;

  const updateProfile = useUpdateProfile();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const [fullName, setFullName] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [removeAvatar, setRemoveAvatar] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [nameError, setNameError] = useState("");

  useEffect(() => {
    if (user?.fullName) {
      setFullName(user.fullName);
    }
  }, [user?.fullName]);

  useEffect(() => {
    if (removeAvatar) {
      setPreview(null);
      return;
    }

    if (avatarFile) {
      const objectUrl = URL.createObjectURL(avatarFile);
      setPreview(objectUrl);

      return () => URL.revokeObjectURL(objectUrl);
    }

    setPreview(user?.avatar ?? null);
  }, [avatarFile, removeAvatar, user?.avatar]);

  const handleAvatarChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    // Allow selecting the same file again after removing it.
    event.target.value = "";

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.add({
        title: "ভুল ফাইল",
        description: "অনুগ্রহ করে একটি ছবির ফাইল নির্বাচন করুন।",
        type: "error",
      });
      return;
    }

    if (file.size > MAX_AVATAR_SIZE) {
      toast.add({
        title: "ছবির সাইজ বেশি",
        description: "প্রোফাইল ছবির সাইজ ৫MB-এর কম হতে হবে।",
        type: "error",
      });
      return;
    }

    setRemoveAvatar(false);
    setAvatarFile(file);
  };

  const handleRemoveAvatar = () => {
    // Cancel a newly selected file first, then fall back to removing the
    // avatar that is currently saved on the profile.
    if (avatarFile) {
      setAvatarFile(null);
      setRemoveAvatar(false);
      return;
    }

    setRemoveAvatar(true);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedName = fullName.trim();

    if (trimmedName.length < 2) {
      setNameError("পুরো নাম কমপক্ষে ২ অক্ষরের হতে হবে।");
      return;
    }

    setNameError("");

    updateProfile.mutate(
      {
        fullName: trimmedName,
        avatar: avatarFile ?? undefined,
        removeAvatar: removeAvatar || undefined,
      },
      {
        onSuccess: () => {
          toast.add({
            title: "প্রোফাইল আপডেট হয়েছে",
            description: "আপনার প্রোফাইল তথ্য সফলভাবে সংরক্ষণ করা হয়েছে।",
            type: "success",
          });

          setAvatarFile(null);
          setRemoveAvatar(false);
        },
        onError: (error) => {
          toast.add({
            title: "প্রোফাইল আপডেট ব্যর্থ হয়েছে",
            description: getErrorMessage(error),
            type: "error",
          });
        },
      },
    );
  };

  if (isPending) {
    return (
      <Card className="border border-[#E7ECE8] bg-white ring-0">
        <CardContent className="flex items-center justify-center gap-2 py-16 text-sm text-muted-foreground">
          <Spinner />
          প্রোফাইল লোড হচ্ছে...
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border border-[#E7ECE8] bg-white ring-0">
      <CardHeader className="border-b border-[#E9EEEA]">
        <div className="flex items-start gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#E8F3EC] text-[#176B45]">
            <User className="size-5" />
          </span>

          <div>
            <CardTitle className="text-[#20372A]">প্রোফাইল তথ্য</CardTitle>

            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              আপনার নাম ও প্রোফাইল ছবি পরিবর্তন করুন।
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-5">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Profile Photo */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative w-fit">
              <Avatar className="size-24 border-4 border-[#EAF3ED] shadow-sm">
                {preview ? (
                  <AvatarImage src={preview} alt={fullName || "প্রোফাইল ছবি"} />
                ) : null}

                <AvatarFallback className="bg-[#176B45] text-xl font-bold text-white">
                  {getInitials(fullName)}
                </AvatarFallback>
              </Avatar>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                aria-label="প্রোফাইল ছবি পরিবর্তন করুন"
                className="absolute -bottom-1 -right-1 flex size-8 items-center justify-center rounded-full border-2 border-white bg-[#176B45] text-white shadow-sm transition-colors hover:bg-[#104B34]"
              >
                <Camera className="size-4" />
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarChange}
              />
            </div>

            <div className="min-w-0 space-y-2">
              <p className="text-sm font-semibold text-[#20372A]">
                প্রোফাইল ছবি
              </p>

              <p className="text-xs leading-5 text-muted-foreground">
                JPG, PNG বা WEBP ফাইল আপলোড করুন। সর্বোচ্চ সাইজ ৫MB।
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  className="border-[#dce5de] text-[#176B45] hover:bg-[#EAF3ED]"
                >
                  <Camera className="size-4" />
                  ছবি পরিবর্তন করুন
                </Button>

                {(preview || avatarFile) && !removeAvatar ? (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={handleRemoveAvatar}
                    className="text-red-600 hover:bg-red-50 hover:text-red-700"
                  >
                    <Trash2 className="size-4" />
                    ছবি মুছুন
                  </Button>
                ) : null}
              </div>
            </div>
          </div>

          {/* Name & Email */}
          <div className="grid gap-4 sm:grid-cols-2">
            <Field data-invalid={Boolean(nameError)} className="gap-1.5">
              <FieldLabel
                htmlFor="fullName"
                className="text-sm font-semibold text-[#26352d]"
              >
                পুরো নাম
              </FieldLabel>

              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#68766d]" />

                <Input
                  id="fullName"
                  name="fullName"
                  value={fullName}
                  onChange={(event) => {
                    setFullName(event.target.value);
                    setNameError("");
                  }}
                  placeholder="আপনার পুরো নাম লিখুন"
                  autoComplete="name"
                  aria-invalid={Boolean(nameError)}
                  className="h-11 border-[#dce5de] bg-[#f9fbf9] pl-9 text-sm transition focus-visible:border-[#176B45] focus-visible:bg-white focus-visible:ring-[#176B45]/20"
                />
              </div>

              {nameError ? <FieldError errors={[{ message: nameError }]} /> : null}
            </Field>

            <Field className="gap-1.5">
              <FieldLabel
                htmlFor="email"
                className="text-sm font-semibold text-[#26352d]"
              >
                ইমেইল
              </FieldLabel>

              <div
                className="relative"
                title="ইমেইল পরিবর্তন করা যাবে না"
              >
                <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#87938B]" />

                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={user?.email ?? ""}
                  readOnly
                  disabled
                  title="ইমেইল পরিবর্তন করা যাবে না"
                  className="h-11 cursor-not-allowed border-[#dce5de] bg-[#eef2ef] pl-9 text-sm text-[#68766d]"
                />
              </div>

              <FieldDescription className="flex items-center gap-1.5 text-xs">
                <Info className="size-3.5 shrink-0 text-[#176B45]" />
                ইমেইল পরিবর্তন করা যাবে না
              </FieldDescription>
            </Field>
          </div>

          <div className="flex justify-end border-t border-[#E9EEEA] pt-4">
            <Button
              type="submit"
              disabled={updateProfile.isPending}
              className="h-10 bg-[#176B45] px-5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#104B34] disabled:opacity-60"
            >
              {updateProfile.isPending ? (
                <>
                  <Spinner /> সংরক্ষণ হচ্ছে...
                </>
              ) : (
                "প্রোফাইল আপডেট করুন"
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
