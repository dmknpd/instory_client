"use client";

import { useMutation } from "@tanstack/react-query";
import { aiApi } from "@/src/services/api/story/ai.api";
import toast from "react-hot-toast";
import { isAxiosError } from "axios";

function extractErrorMessage(error: unknown, fallback: string): string {
  if (!isAxiosError(error) || !error.response?.data) return fallback;

  const data = error.response.data as {
    message: string;
    errors?: Record<string, string>;
  };

  // Prefer the first field-specific error over the generic message
  if (data.errors) {
    const firstError = Object.values(data.errors)[0];
    if (firstError) return firstError;
  }

  return data.message || fallback;
}

export const useGenerateDescription = () => {
  return useMutation({
    mutationFn: (file: File) => {
      const formData = new FormData();
      formData.append("image", file);
      return aiApi.generateDescription(formData);
    },
    onError: (error) => {
      console.error("Generate description error:", error);
      toast.error(extractErrorMessage(error, "Failed to generate description"));
    },
  });
};

export const useGenerateTitle = () => {
  return useMutation({
    mutationFn: (file: File) => {
      const formData = new FormData();
      formData.append("image", file);
      return aiApi.generateTitle(formData);
    },
    onError: (error) => {
      console.error("Generate title error:", error);
      toast.error(extractErrorMessage(error, "Failed to generate title"));
    },
  });
};
