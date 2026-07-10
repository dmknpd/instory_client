"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { pageApi } from "@/src/services/api/story/page.api";
import { storyKeys } from "@/src/hooks/story/storyKeys";
import toast from "react-hot-toast";

export const useDeletePage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      storyId,
      id,
    }: {
      storyId: number;
      id: number;
    }) => pageApi.deletePage(storyId, id),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: storyKeys.detail(variables.storyId),
      });
      queryClient.invalidateQueries({ queryKey: storyKeys.all });
    },
    onError: (error) => {
      console.error("Delete page error:", error);
      toast.error("Failed to delete page");
    },
  });
};
