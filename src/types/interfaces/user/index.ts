export interface IUser {
  id: string;
  email: string;
  password: string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string;
}
export enum ROLE {
  ADMIN = "admin",
}

export enum OTP_REASON_ENUM {
  FORGOT_PASSWORD = "forgot_password",
  VERIFY_EMAIL = "verify_email",
}
