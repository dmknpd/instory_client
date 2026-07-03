"use client";

import { useMutation } from "@tanstack/react-query";
import { aiApi } from "@/src/services/api/story/ai.api";
import toast from "react-hot-toast";

export const useGenerateDescription = () => {
  return useMutation({
    mutationFn: (file: File) => aiApi.generateDescription(file),
    onError: (error) => {
      console.error("Generate description error:", error);
      toast.error("Failed to generate description");
    },
  });
};

export const useGenerateTitle = () => {
  return useMutation({
    mutationFn: (file: File) => aiApi.generateTitle(file),
    onError: (error) => {
      console.error("Generate title error:", error);
      toast.error("Failed to generate title");
    },
  });
};
