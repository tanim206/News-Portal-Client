export type UserRole =
  | "SUPER_ADMIN"
  | "ADMIN"
  | "MODERATOR"
  | "REPORTER"
  | "USER";

export type UserStatus = "ACTIVE" | "BLOCKED" | "DELETED";

export type AuthProvider = "CREDENTIALS" | "GOOGLE";

export interface IUser {
  userId: string;
  fullName: string;
  email: string;
  phone?: string | null;
  avatar?: string | null;
  role: UserRole;
  status: UserStatus;
  authProvider: AuthProvider;
  emailVerified: boolean;
  /** True when a login password has already been assigned. */
  hasPassword?: boolean;
  /**
   * True once the password has been assigned **and** the credentials email has
   * been delivered. The backend then refuses any further password / credentials
   * trigger for this account (HTTP 409).
   */
  credentialsSent?: boolean;
  createdAt: string | Date;
  updatedAt: string | Date;
}

export interface IUserResponse<T = IUser> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
}

export interface IUpdateProfilePayload {
  fullName?: string;
  avatar?: File | null;
  removeAvatar?: boolean;
}

export interface IChangePasswordPayload {
  oldPassword: string;
  newPassword: string;
  confirmNewPassword: string;
}

// ==========================================
// ADMIN USER MANAGEMENT (Super Admin)
// ==========================================

export type InvitationStatus = "PENDING" | "ACCEPTED";

export interface IInvitedBy {
  userId: string;
  fullName: string;
  email: string;
}

/**
 * Invitation stored in Redis by the backend and returned to the
 * Super Admin dashboard (pending + accepted).
 */
export interface IAdminInvitation {
  token: string;
  email: string;
  fullName: string;
  status: InvitationStatus;
  invitedBy: IInvitedBy | null;
  createdAt: string;
  acceptedAt: string | null;
  expiresAt: string;
}

export interface IAdminUsersData {
  users: IUser[];
  invitations: IAdminInvitation[];
}

export interface IAdminUsersResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IAdminUsersData;
}

export interface IInviteAdminPayload {
  email: string;
  fullName?: string;
}

export interface IAssignPasswordPayload {
  password: string;
}

export interface IAdminUserResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IUser | null;
}

export interface IMessageResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: IAdminInvitation | null;
}
