"use client";

import { useMutation } from "@tanstack/react-query";
import { aiApi } from "@/src/services/api/story/ai.api";
import toast from "react-hot-toast";

export const useGenerateDescription = () => {
  return useMutation({
    mutationFn: (file: File) => {
      const formData = new FormData();
      formData.append("image", file);
      return aiApi.generateDescription(formData);
    },
    onError: (error) => {
      console.error("Generate description error:", error);
      toast.error("Failed to generate description");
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
      toast.error("Failed to generate title");
    },
  });
};
