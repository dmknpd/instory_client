"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authApi } from "@/src/services/api/auth/auth.api";
import { LoginFormData } from "@/src/services/validation/auth/login.schema";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { RegisterFormData } from "@/src/services/validation/auth/register.schema";
import { ForgotPasswordFormData } from "@/src/services/validation/auth/forgot-password.schema";
import { ResetPasswordFormData } from "@/src/services/validation/auth/reset-password.schema";
import { useTokenStore } from "@/src/lib/tokenStore";

export const authKeys = {
  all: ["auth"] as const,
  refresh: () => [...authKeys.all, "refresh"] as const,
};

export const useMe = () => {
  const { data, isPending } = useQuery({
    queryKey: ["me"],
    queryFn: () => authApi.me(),
    staleTime: Infinity,
    gcTime: Infinity,
  });

  return { user: data?.data, isPending };
};

export const useLogin = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const setToken = useTokenStore((s) => s.setToken);

  return useMutation({
    mutationFn: (payload: LoginFormData) => authApi.login(payload),

    onSuccess: (data) => {
      setToken(data.data.accessToken);
      queryClient.invalidateQueries({ queryKey: authKeys.all });
      router.push("/");
    },

    onError: (error) => {
      console.error("Login error:", error);
    },
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: (payload: RegisterFormData) => authApi.register(payload),
    onSuccess: (data) => {
      toast.success(data.message);
    },
    onError: (error) => {
      console.error("Registration error:", error);
    },
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();
  const router = useRouter();
  const setToken = useTokenStore((s) => s.setToken);

  return useMutation({
    mutationFn: () => authApi.logout(),
    onSettled: () => {
      setToken(null);
      queryClient.clear();
      router.push("/login");
    },
  });
};

export const useConfirmEmail = () => {
  return useMutation({
    mutationFn: (token: string) => authApi.confirmEmail(token),
    onError: (error) => {
      console.error("Email confirmation error:", error);
    },
  });
};

export const useRequestPasswordReset = () => {
  return useMutation({
    mutationFn: (payload: ForgotPasswordFormData) =>
      authApi.requestPasswordReset(payload),
    onSuccess: (data) => {
      toast.success(data.message);
    },
    onError: (error) => {
      console.error("Password reset request error:", error);
      toast.error("Failed to request password reset");
    },
  });
};

export const useValidateResetToken = () => {
  return useMutation({
    mutationFn: (token: string) => authApi.validateResetToken(token),
    onError: (error) => {
      console.error("Reset password token validation error:", error);
      toast.error("Failed to validate reset token");
    },
  });
};

export const useResetPassword = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: ({
      token,
      payload,
    }: {
      token: string;
      payload: ResetPasswordFormData;
    }) => authApi.resetPassword(token, payload),
    onSuccess: (data) => {
      toast.success(data.message);
      router.replace("/login");
    },
    onError: (error) => {
      console.error("Password reset error:", error);
      toast.error("Failed to reset password");
    },
  });
};
