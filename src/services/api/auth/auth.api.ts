import { ApiResponse } from "@/src/types/Response.type";
import api, { innerApi } from "../api";
import { LoginFormData } from "../../validation/auth/login.schema";
import { RegisterFormData } from "../../validation/auth/register.schema";
import { ForgotPasswordFormData } from "../../validation/auth/forgot-password.schema";
import { ResetPasswordFormData } from "../../validation/auth/reset-password.schema";
import { User } from "@/src/types/Uers.type";

export type AuthResponse = ApiResponse<{
  accessToken: string;
}>;

export const authApi = {
  //internal
  login: (payload: LoginFormData) =>
    innerApi.post<AuthResponse>("/api/auth/login", payload),

  refresh: () => innerApi.post<AuthResponse>("/api/auth/refresh"),

  logout: () => innerApi.post<ApiResponse>("/api/auth/logout"),

  me: () => innerApi.get<ApiResponse<User>>("/api/auth/me"),

  //external
  register: (payload: RegisterFormData) =>
    api.post<ApiResponse>("/auth/register", payload),

  confirmEmail: (token: string) =>
    api.get<ApiResponse>("/auth/confirm", { params: { token } }),

  logoutAll: () => api.post<ApiResponse>("/auth/logout-all"),

  requestPasswordReset: (payload: ForgotPasswordFormData) =>
    api.post<ApiResponse>("/auth/forgot-password", payload),

  validateResetToken: (token: string) =>
    api.get<ApiResponse>("/auth/reset-password", { params: { token } }),

  resetPassword: (token: string, payload: ResetPasswordFormData) =>
    api.post<ApiResponse>("/auth/reset-password", payload, {
      params: { token },
    }),
};
