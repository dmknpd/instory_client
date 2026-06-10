"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  authApi,
  AuthResponse,
  RegisterPayload,
  ResetPasswordPayload,
  RequestResetPasswordPayload,
} from "../services/api/auth/auth.api";
import { useCallback } from "react";
import { LoginFormData } from "../services/validation/auth/login.schema";
import { ApiResponse } from "../types/Response.type";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export const authKeys = {
  all: ["auth"] as const,
  refresh: () => [...authKeys.all, "refresh"] as const,
};

export const useAuth = () => {
  const queryClient = useQueryClient();

  const isLoggedIn = !!localStorage.getItem("accessToken");

  return {
    isLoggedIn,
    logout: useCallback(() => {
      localStorage.removeItem("accessToken");
      queryClient.clear();
    }, [queryClient]),
  };
};

export const useLogin = () => {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: (payload: LoginFormData) => authApi.login(payload),

    onSuccess: (response) => {
      const accessToken = response.data.data?.accessToken;

      if (accessToken) {
        localStorage.setItem("accessToken", accessToken);

        queryClient.invalidateQueries({
          queryKey: authKeys.all,
        });

        router.push("/");
      }
    },

    onError: (error) => {
      console.error("Login error:", error);
    },
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: (payload: RegisterPayload) => authApi.register(payload),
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

  return useMutation({
    mutationFn: () => authApi.logout(),
    onSuccess: () => {
      localStorage.removeItem("accessToken");
      queryClient.clear();
    },
    onError: (error) => {
      console.error("Logout error:", error);
      // Clear token anyway on error
      localStorage.removeItem("accessToken");
      queryClient.clear();
    },
  });
};

export const useLogoutAll = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => authApi.logoutAll(),
    onSuccess: () => {
      localStorage.removeItem("accessToken");
      queryClient.clear();
    },
    onError: (error) => {
      console.error("Logout all error:", error);
      localStorage.removeItem("accessToken");
      queryClient.clear();
    },
  });
};

// export const useConfirmEmail = () => {
//   const queryClient = useQueryClient();

//   return useMutation({
//     mutationFn: (token: string) => authApi.confirmEmail(token),
//     onSuccess: (response: { data: AuthResponse }) => {
//       const { data } = response.data;
//       if (data?.accessToken) {
//         localStorage.setItem("accessToken", data.accessToken);
//         queryClient.invalidateQueries({ queryKey: authKeys.all });
//       }
//     },
//     onError: (error) => {
//       console.error("Email confirmation error:", error);
//     },
//   });
// };

export const useRequestPasswordReset = () => {
  return useMutation({
    mutationFn: (payload: RequestResetPasswordPayload) =>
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

// export const useResetPassword = () => {
//   return useMutation({
//     mutationFn: ({
//       token,
//       payload,
//     }: {
//       token: string;
//       payload: ResetPasswordPayload;
//     }) => authApi.resetPassword(token, payload),
//     onError: (error) => {
//       console.error("Password reset error:", error);
//     },
//   });
// };

export const useRefresh = () => {
  return useQuery({
    queryKey: authKeys.refresh(),
    queryFn: async () => {
      const response = await authApi.refresh();
      const { data } = response.data;
      if (data?.accessToken) {
        localStorage.setItem("accessToken", data.accessToken);
      }
      return response.data;
    },
    enabled: !!localStorage.getItem("accessToken"),
    staleTime: 1000 * 60 * 4, // 4 minutes
    gcTime: 1000 * 60 * 5, // 5 minutes
  });
};
