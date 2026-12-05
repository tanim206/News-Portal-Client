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
