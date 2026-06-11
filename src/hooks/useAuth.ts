"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authApi } from "../services/api/auth/auth.api";
import { LoginFormData } from "../services/validation/auth/login.schema";
import { ApiResponse } from "../types/Response.type";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { RegisterFormData } from "../services/validation/auth/register.schema";
import { ForgotPasswordFormData } from "../services/validation/auth/forgot-password.schema";
import { ResetPasswordFormData } from "../services/validation/auth/reset-password.schema";

export const authKeys = {
  all: ["auth"] as const,
  refresh: () => [...authKeys.all, "refresh"] as const,
};

export const useMe = () => {
  const { data, isPending } = useQuery({
    queryKey: ["me"],
    queryFn: async () => {
      const response = await authApi.me();
      return response.data;
    },
    staleTime: Infinity,
    gcTime: Infinity,
  });

  return { user: data?.data, isPending };
};

export const useLogin = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (payload: LoginFormData) => authApi.login(payload),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: authKeys.all });
      router.push("/");
    },

    onError: (error) => {
      console.error("Login error:", error);
      if (error instanceof Error) {
        console.error("Error message:", error.message);
      }
      toast.error("Login failed");
    },
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: (payload: RegisterFormData) => authApi.register(payload),
    onSuccess: (response: { data: ApiResponse }) => {
      const { message } = response.data;
      toast.success(message);
    },
    onError: (error) => {
      console.error("Registration error:", error);
      toast.error("Registration failed");
    },
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: () => authApi.logout(),
    onSuccess: () => {
      if (typeof window !== "undefined") {
        localStorage.removeItem("accessToken");
      }
      queryClient.removeQueries({ queryKey: ["me"] });
      queryClient.clear();
      router.push("/login");
    },
    onError: () => {
      if (typeof window !== "undefined") {
        localStorage.removeItem("accessToken");
      }
      queryClient.removeQueries({ queryKey: ["me"] });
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
    onSuccess: (response: { data: ApiResponse }) => {
      const { message } = response.data;
      toast.success(message);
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
    onSuccess: (response: { data: ApiResponse }) => {
      const { message } = response.data;
      toast.success(message);

      router.replace("/login");
    },
    onError: (error) => {
      console.error("Password reset error:", error);
      toast.error("Failed to reset password");
    },
  });
};

// export const useRefresh = () => {
//   return useQuery({
//     queryKey: authKeys.refresh(),
//     queryFn: async () => {
//       const response = await authApi.refresh();
//       const { data } = response.data;
//       if (data?.accessToken) {
//         localStorage.setItem("accessToken", data.accessToken);
//       }
//       return response.data;
//     },
//     enabled: !!Cookies.get("accessToken"),
//     staleTime: 1000 * 60 * 4, // 4 minutes
//     gcTime: 1000 * 60 * 5, // 5 minutes
//   });
// };
