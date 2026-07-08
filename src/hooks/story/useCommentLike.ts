import { commentApi } from "@/src/services/api/story/comment.api";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { commentKeys } from "./useComment";
import toast from "react-hot-toast";

export const useCommentLike = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      storyId,
      pageId,
      commentId,
    }: {
      storyId: number;
      pageId: number;
      commentId: number;
    }) => commentApi.toggleLike(storyId, pageId, commentId),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: commentKeys.byPage(variables.storyId, variables.pageId),
      });
    },
    onError: () => {
      toast.error("Failed to toggle comment like");
    },
  });
};
