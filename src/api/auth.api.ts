import apiClient from "@/lib/apiClient";

import type {
  IChangePasswordPayload,
  IUpdateProfilePayload,
  IUserResponse,
  LoginPayload,
} from "@/types";

export function adminLogin(payload: LoginPayload) {
  return apiClient("/auth/login", { method: "POST", body: payload });
}

export function adminLogout() {
  return apiClient("/auth/logout", { method: "POST" });
}

export function getMe() {
  return apiClient<IUserResponse>("/auth/me");
}

export function updateProfile(payload: IUpdateProfilePayload) {
  const formData = new FormData();

  if (payload.fullName !== undefined) {
    formData.append("fullName", payload.fullName);
  }

  if (payload.avatar) {
    formData.append("avatar", payload.avatar);
  }

  if (payload.removeAvatar) {
    formData.append("removeAvatar", "true");
  }

  return apiClient<IUserResponse>("/auth/profile", {
    method: "PATCH",
    body: formData,
  });
}

export function changePassword(payload: IChangePasswordPayload) {
  return apiClient<{
    success: boolean;
    statusCode: number;
    message: string;
    data: null;
  }>("/auth/change-password", {
    method: "PATCH",
    body: payload,
  });
}
