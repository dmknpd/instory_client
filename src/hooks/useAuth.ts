"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authApi } from "../services/api/auth/auth.api";
import { useEffect, useState } from "react";
import { LoginFormData } from "../services/validation/auth/login.schema";
import { ApiResponse } from "../types/Response.type";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { RegisterFormData } from "../services/validation/auth/register.schema";
import { ForgotPasswordFormData } from "../services/validation/auth/forgot-password.schema";
import { ResetPasswordFormData } from "../services/validation/auth/reset-password.schema";

export const authKeys = {
  all: ["auth"] as const,
  refresh: () => [...authKeys.all, "refresh"] as const,
};
export const useAuth = () => {
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    authApi
      .refresh()
      .then(() => setIsAuth(true))
      .catch(() => setIsAuth(false));
  }, []);

  return { isAuth };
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
      queryClient.clear();
      router.push("/login");
    },
    onError: () => {
      queryClient.clear();
      router.push("/login");
    },
  });
};

export const useLogoutAll = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => authApi.logoutAll(),
    onSuccess: () => {
      Cookies.remove("accessToken");
      queryClient.clear();
    },
    onError: (error) => {
      console.error("Logout all error:", error);
      Cookies.remove("accessToken");
      queryClient.clear();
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
