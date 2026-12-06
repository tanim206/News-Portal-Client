import apiClient from "@/lib/apiClient";

import type {
  IAdminInvitation,
  IAdminUserResponse,
  IAdminUsersResponse,
  IAssignPasswordPayload,
  IInviteAdminPayload,
  IMessageResponse,
  UserStatus,
} from "@/types";

// GET ADMINS + INVITATIONS (SUPER_ADMIN)
export function getAdminUsers(): Promise<IAdminUsersResponse> {
  return apiClient<IAdminUsersResponse>("/users", { method: "GET" });
}

// INVITE ADMIN (Redis + 3 day TTL + invitation email)
export function inviteAdmin(payload: IInviteAdminPayload) {
  return apiClient<IMessageResponse>("/users/invite", {
    method: "POST",
    body: payload,
  });
}

// ACCEPT INVITATION (public, from the email link)
export function acceptInvitation(token: string) {
  return apiClient<IMessageResponse>("/users/invite/accept", {
    method: "POST",
    body: { token },
  });
}

// CANCEL INVITATION (Super Admin — the Accept link stops working at once)
export function cancelInvitation(email: string) {
  return apiClient<IMessageResponse>(
    `/users/invite/${encodeURIComponent(email)}`,
    {
      method: "DELETE",
    },
  );
}

// CONFIRM ACCEPTED INVITATION -> CREATE ADMIN
export function confirmInvitation(email: string) {
  return apiClient<IAdminUserResponse>("/users/invite/confirm", {
    method: "POST",
    body: { email },
  });
}

// ASSIGN / SET ADMIN PASSWORD
export function setAdminPassword(userId: string, payload: IAssignPasswordPayload) {
  return apiClient<IAdminUserResponse>(
    `/users/${encodeURIComponent(userId)}/password`,
    {
      method: "PATCH",
      body: payload,
    },
  );
}

// ASSIGN PASSWORD + SEND CREDENTIALS EMAIL ("সেন্ড ইমেইল")
export function sendAdminCredentials(
  userId: string,
  payload: IAssignPasswordPayload,
) {
  return apiClient<IAdminUserResponse>(
    `/users/${encodeURIComponent(userId)}/send-email`,
    {
      method: "POST",
      body: payload,
    },
  );
}

// BLOCK / UNBLOCK ADMIN
export function updateAdminStatus(userId: string, status: UserStatus) {
  return apiClient<IAdminUserResponse>(
    `/users/${encodeURIComponent(userId)}/status`,
    {
      method: "PATCH",
      body: { status },
    },
  );
}

// DELETE ADMIN
export function deleteAdminUser(userId: string) {
  return apiClient<IAdminUserResponse>(
    `/users/${encodeURIComponent(userId)}`,
    {
      method: "DELETE",
    },
  );
}
