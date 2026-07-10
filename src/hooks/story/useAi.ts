"use client";

import { useMutation } from "@tanstack/react-query";
import { aiApi } from "@/src/services/api/story/ai.api";
import toast from "react-hot-toast";
import { ApiError } from "@/src/services/api/api";

function extractErrorMessage(error: unknown, fallback: string): string {
  if (!(error instanceof ApiError)) return fallback;

  // Prefer the first field-specific error over the generic message
  if (error.body.errors) {
    const firstError = Object.values(error.body.errors)[0];
    if (firstError) return firstError;
  }

  return error.body.message || fallback;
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
