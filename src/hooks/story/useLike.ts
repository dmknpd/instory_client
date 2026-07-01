"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { likeApi } from "@/src/services/api/story/like.api";
import { storyKeys } from "@/src/hooks/story/useStory";
import toast from "react-hot-toast";

export const useLike = (storyId: number) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => likeApi.toggleLike(storyId),
    onSuccess: (response) => {
      queryClient.invalidateQueries({ queryKey: storyKeys.detail(storyId) });
      queryClient.invalidateQueries({ queryKey: storyKeys.lists() });
      queryClient.invalidateQueries({ queryKey: storyKeys.likedLists() });
      toast.success(response.message);
    },
    onError: () => {
      toast.error("Failed to toggle like");
    },
  });
};
