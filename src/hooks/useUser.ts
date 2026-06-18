"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { userApi } from "../services/api/user/user.api";
import { ApiResponse } from "../types/Response.type";
import { AvatarFormData } from "../services/validation/user/avatar.schema";

export const userKeys = {
  all: ["users"] as const,
  me: () => [...userKeys.all, "me"] as const,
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
