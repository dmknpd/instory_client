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
  login: async (payload: LoginFormData) => {
    const { data } = await api.post<AuthResponse>("/auth/login", payload);
    return data;
  },

  logout: async () => {
    const { data } = await api.post<ApiResponse>("/auth/logout");
    return data;
  },

  me: async () => {
    const { data } = await api.get<ApiResponse<User>>("/auth/me");
    return data;
  },

  register: async (payload: RegisterFormData) => {
    const { data } = await api.post<ApiResponse>("/auth/register", payload);
    return data;
  },

  confirmEmail: async (token: string) => {
    const { data } = await api.get<ApiResponse>("/auth/confirm", { params: { token } });
    return data;
  },

  logoutAll: async () => {
    const { data } = await api.post<ApiResponse>("/auth/logout-all");
    return data;
  },

  requestPasswordReset: async (payload: ForgotPasswordFormData) => {
    const { data } = await api.post<ApiResponse>("/auth/forgot-password", payload);
    return data;
  },

  validateResetToken: async (token: string) => {
    const { data } = await api.get<ApiResponse>("/auth/reset-password", { params: { token } });
    return data;
  },

  resetPassword: async (token: string, payload: ResetPasswordFormData) => {
    const { data } = await api.post<ApiResponse>("/auth/reset-password", payload, {
      params: { token },
    });
    return data;
  },
};
