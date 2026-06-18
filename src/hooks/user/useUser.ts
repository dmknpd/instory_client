"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { userApi } from "@/src/services/api/user/user.api";
import { ApiResponse } from "@/src/types/Response.type";
import { AvatarFormData } from "@/src/services/validation/user/avatar.schema";

const cacheTime = {
  staleTime: 1000 * 60 * 5, //5min
  gcTime: 1000 * 60 * 10,
};

export const userKeys = {
  all: ["users"] as const,
  me: () => [...userKeys.all, "me"] as const,
  detail: (id: number) => [...userKeys.all, "detail", id] as const,
};

export const useUser = (id: number | undefined, options?: { enabled?: boolean }) => {
  return useQuery({
    queryKey: userKeys.detail(id!),
    queryFn: () => userApi.getUser(id!).then((res) => res.data),
    enabled: (options?.enabled ?? true) && !!id,
    ...cacheTime,
  });
};

export const useUploadAvatar = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: AvatarFormData) => {
      const formData = new FormData();
      formData.append("avatar", data.avatar);

      return userApi.uploadAvatar(formData);
    },

    onSuccess: (response: { data: ApiResponse }) => {
      toast.success(response.data.message);
      queryClient.invalidateQueries({ queryKey: ["me"] });
    },

    onError: (error: Error) => {
      console.error("Avatar upload error:", error);
      toast.error("Failed to upload avatar");
    },
  });
};
