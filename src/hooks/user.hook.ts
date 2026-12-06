"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  acceptInvitation,
  cancelInvitation,
  confirmInvitation,
  deleteAdminUser,
  getAdminUsers,
  inviteAdmin,
  sendAdminCredentials,
  setAdminPassword,
  updateAdminStatus,
} from "@/api";

import { toast } from "@/components/ui/toast";

import type { UserStatus } from "@/types";

function getErrorMessage(error: unknown): string {
  const err = error as {
    data?: { message?: string };
    message?: string;
  };

  const message = err?.data?.message || err?.message || "";

  // The production error handler hides detailed messages, so fall back to a
  // friendly Bengali message instead of leaking "Internal Server Error".
  if (!message || message === "Internal Server Error") {
    return "কিছু একটা সমস্যা হয়েছে। অনুগ্রহ করে আবার চেষ্টা করুন।";
  }

  return message;
}

function invalidateAdminUsers(
  queryClient: ReturnType<typeof useQueryClient>,
) {
  queryClient.invalidateQueries({ queryKey: ["admin-users"] });
}

// GET ADMINS + INVITATIONS
export function useGetAdminUsers() {
  return useQuery({
    queryKey: ["admin-users"],
    queryFn: getAdminUsers,
    select: (res) => ({
      users: res.data?.users ?? [],
      invitations: res.data?.invitations ?? [],
    }),
  });
}

// INVITE ADMIN
export function useInviteAdmin() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: inviteAdmin,

    onSuccess: (res, variables) => {
      toast.add({
        title: "আমন্ত্রণ পাঠানো হয়েছে",
        description: `${variables.email} ঠিকানায় আমন্ত্রণ ইমেইল পাঠানো হয়েছে। আমন্ত্রণটি ৩ দিন পর্যন্ত কার্যকর থাকবে।`,
        type: "success",
      });

      invalidateAdminUsers(queryClient);
    },

    onError: (error) => {
      toast.add({
        title: "আমন্ত্রণ পাঠানো ব্যর্থ হয়েছে",
        description: getErrorMessage(error),
        type: "error",
      });
    },
  });
}

// ACCEPT INVITATION (public accept page)
export function useAcceptInvitation() {
  return useMutation({
    mutationFn: acceptInvitation,

    onSuccess: (res) => {
      toast.add({
        title: "আমন্ত্রণ গ্রহণ হয়েছে",
        description: res.message,
        type: "success",
      });
    },

    onError: (error) => {
      toast.add({
        title: "আমন্ত্রণ গ্রহণ করা যায়নি",
        description: getErrorMessage(error),
        type: "error",
      });
    },
  });
}

// CANCEL INVITATION (Super Admin)
export function useCancelInvitation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cancelInvitation,

    onSuccess: () => {
      toast.add({
        title: "আমন্ত্রণ বাতিল হয়েছে",
        description:
          "আমন্ত্রণটি বাতিল করা হয়েছে। ইমেইলের গ্রহণ লিংকটি আর কাজ করবে না।",
        type: "success",
      });

      invalidateAdminUsers(queryClient);
    },

    onError: (error) => {
      toast.add({
        title: "আমন্ত্রণ বাতিল করা যায়নি",
        description: getErrorMessage(error),
        type: "error",
      });
    },
  });
}

// CONFIRM INVITATION -> CREATE ADMIN
export function useConfirmInvitation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: confirmInvitation,

    onSuccess: () => {
      toast.add({
        title: "অ্যাডমিন নিবন্ধন সফল হয়েছে",
        description:
          "ব্যবহারকারী সফলভাবে অ্যাডমিন হিসেবে তৈরি হয়েছে। এখন পাসওয়ার্ড সেট করে ইমেইল পাঠান।",
        type: "success",
      });

      invalidateAdminUsers(queryClient);
    },

    onError: (error) => {
      toast.add({
        title: "অ্যাডমিন নিবন্ধন ব্যর্থ হয়েছে",
        description: getErrorMessage(error),
        type: "error",
      });
    },
  });
}

// ASSIGN / SET PASSWORD
export function useSetAdminPassword() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      userId,
      password,
    }: {
      userId: string;
      password: string;
    }) => setAdminPassword(userId, { password }),

    onSuccess: () => {
      toast.add({
        title: "পাসওয়ার্ড সেট হয়েছে",
        description: "অ্যাডমিনের পাসওয়ার্ড সফলভাবে সেট করা হয়েছে।",
        type: "success",
      });

      invalidateAdminUsers(queryClient);
    },

    onError: (error) => {
      toast.add({
        title: "পাসওয়ার্ড সেট করা যায়নি",
        description: getErrorMessage(error),
        type: "error",
      });
    },
  });
}

// ASSIGN PASSWORD + "সেন্ড ইমেইল"
export function useSendAdminCredentials() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      userId,
      password,
    }: {
      userId: string;
      password: string;
    }) => sendAdminCredentials(userId, { password }),

    onSuccess: (res) => {
      toast.add({
        title: "ইমেইল পাঠানো হয়েছে",
        description: `${
          res.data?.email || "অ্যাডমিন"
        } এর লগইন ইমেইল, পাসওয়ার্ড ও লগইন লিংকসহ ইমেইল পাঠানো হয়েছে।`,
        type: "success",
      });

      invalidateAdminUsers(queryClient);
    },

    onError: (error) => {
      toast.add({
        title: "ইমেইল পাঠানো ব্যর্থ হয়েছে",
        description: getErrorMessage(error),
        type: "error",
      });
    },
  });
}

// BLOCK / UNBLOCK
export function useUpdateAdminStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      userId,
      status,
    }: {
      userId: string;
      status: UserStatus;
    }) => updateAdminStatus(userId, status),

    onSuccess: (_res, variables) => {
      toast.add({
        title: "স্ট্যাটাস হালনাগাদ হয়েছে",
        description:
          variables.status === "BLOCKED"
            ? "অ্যাকাউন্টটি সফলভাবে ব্লক করা হয়েছে।"
            : "অ্যাকাউন্টটি সফলভাবে আনব্লক করা হয়েছে।",
        type: "success",
      });

      invalidateAdminUsers(queryClient);
    },

    onError: (error) => {
      toast.add({
        title: "স্ট্যাটাস পরিবর্তন ব্যর্থ হয়েছে",
        description: getErrorMessage(error),
        type: "error",
      });
    },
  });
}

// DELETE ADMIN
export function useDeleteAdminUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteAdminUser,

    onSuccess: () => {
      toast.add({
        title: "অ্যাডমিন মুছে ফেলা হয়েছে",
        description: "অ্যাডমিন অ্যাকাউন্টটি সফলভাবে মুছে ফেলা হয়েছে।",
        type: "success",
      });

      invalidateAdminUsers(queryClient);
    },

    onError: (error) => {
      toast.add({
        title: "অ্যাডমিন মুছে ফেলা যায়নি",
        description: getErrorMessage(error),
        type: "error",
      });
    },
  });
}
