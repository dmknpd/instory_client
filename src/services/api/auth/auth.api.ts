import { ApiResponse } from "@/src/types/Response.type";
import api from "@/src/services/api/api";
import { LoginFormData } from "@/src/services/validation/auth/login.schema";
import { RegisterFormData } from "@/src/services/validation/auth/register.schema";
import { ForgotPasswordFormData } from "@/src/services/validation/auth/forgot-password.schema";
import { ResetPasswordFormData } from "@/src/services/validation/auth/reset-password.schema";
import { User } from "@/src/types/User.type";

export type AuthResponse = ApiResponse<{
  accessToken: string;
}>;

export const authApi = {
  login: (payload: LoginFormData) => {
    return api.post<AuthResponse>("/auth/login", payload);
  },

  logout: () => {
    return api.post<ApiResponse>("/auth/logout");
  },

  me: () => {
    return api.get<ApiResponse<User>>("/auth/me");
  },

  register: (payload: RegisterFormData) => {
    return api.post<ApiResponse>("/auth/register", payload);
  },

  confirmEmail: (token: string) => {
    return api.get<ApiResponse>("/auth/confirm", { params: { token } });
  },

  logoutAll: () => {
    return api.post<ApiResponse>("/auth/logout-all");
  },

  requestPasswordReset: (payload: ForgotPasswordFormData) => {
    return api.post<ApiResponse>("/auth/forgot-password", payload);
  },

  validateResetToken: (token: string) => {
    return api.get<ApiResponse>("/auth/reset-password", { params: { token } });
  },

  resetPassword: (token: string, payload: ResetPasswordFormData) => {
    return api.post<ApiResponse>("/auth/reset-password", payload, {
      params: { token },
    });
  },
};
