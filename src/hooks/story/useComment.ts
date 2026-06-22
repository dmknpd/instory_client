"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { commentApi } from "@/src/services/api/story/comment.api";
import { storyKeys } from "@/src/hooks/story/useStory";
import toast from "react-hot-toast";

export const useCreateComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      storyId,
      pageId,
      content,
    }: {
      storyId: number;
      pageId: number;
      content: string;
    }) => commentApi.createComment(storyId, pageId, content),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({
        queryKey: storyKeys.detail(variables.storyId),
      });
      toast.success(data.data.message);
    },
    onError: (error) => {
      console.error("Create comment error:", error);
      toast.error("Failed to create comment");
    },
  });
};

export const useUpdateComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      storyId,
      pageId,
      commentId,
      content,
    }: {
      storyId: number;
      pageId: number;
      commentId: number;
      content: string;
    }) => commentApi.updateComment(storyId, pageId, commentId, content),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({
        queryKey: storyKeys.detail(variables.storyId),
      });
      toast.success(data.data.message);
    },
    onError: (error) => {
      console.error("Update comment error:", error);
      toast.error("Failed to update comment");
    },
  });
};

export const useDeleteComment = () => {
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
    }) => commentApi.deleteComment(storyId, pageId, commentId),
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({
        queryKey: storyKeys.detail(variables.storyId),
      });
      toast.success(data.data.message);
    },
    onError: (error) => {
      console.error("Delete comment error:", error);
      toast.error("Failed to delete comment");
    },
  });
};
