import { ApiResponse } from "@/src/types/Response.type";
import api from "../api";
import { LoginFormData } from "../../validation/auth/login.schema";

// Types
export interface RegisterPayload {
  email: string;
  password: string;
  confirmPassword: string;
}

export interface ResetPasswordPayload {
  password: string;
  confirmPassword: string;
}

export interface RequestResetPasswordPayload {
  email: string;
}

export type AuthResponse = ApiResponse<{
  accessToken: string;
}>;

export const authApi = {
  register: (payload: RegisterPayload) =>
    api.post<ApiResponse>("/auth/register", payload),

  confirmEmail: (token: string) =>
    api.get<ApiResponse>("/auth/confirm", { params: { token } }),

  login: (payload: LoginFormData) =>
    api.post<AuthResponse>("/api/auth/login", payload), // внутренний route

  refresh: () => api.post<AuthResponse>("/api/auth/refresh"), // внутренний route

  logout: () => api.post<ApiResponse>("/auth/logout"),

  logoutAll: () => api.post<ApiResponse>("/auth/logout-all"),

  requestPasswordReset: (payload: RequestResetPasswordPayload) =>
    api.post<ApiResponse>("/auth/forgot-password", payload),

  resetPassword: (token: string, payload: ResetPasswordPayload) =>
    api.post<ApiResponse>("/auth/reset-password", payload, {
      params: { token },
    }),
};
