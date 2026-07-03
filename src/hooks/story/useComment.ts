"use client";

import {
  useMutation,
  useQueryClient,
  useInfiniteQuery,
} from "@tanstack/react-query";
import { commentApi } from "@/src/services/api/story/comment.api";
import toast from "react-hot-toast";

const cacheTime = {
  staleTime: 1000 * 60 * 5, // 5min
  gcTime: 1000 * 60 * 10,
};

export const commentKeys = {
  all: ["comment"] as const,
  byStory: (storyId: number) =>
    [...commentKeys.all, "byPage", storyId] as const,
  byPage: (storyId: number, pageId: number) =>
    [...commentKeys.byStory(storyId), pageId] as const,
};

// --- Infinite query for comments ---
export interface UseCommentsInfiniteParams {
  storyId: number;
  pageId: number;
  limit?: number;
  sortDir?: "ASC" | "DESC";
  enabled?: boolean;
}

export const useCommentsInfinite = ({
  storyId,
  pageId,
  limit = 10,
  sortDir = "ASC",
  enabled,
}: UseCommentsInfiniteParams) => {
  return useInfiniteQuery({
    queryKey: [...commentKeys.byPage(storyId, pageId), { limit, sortDir }],
    queryFn: ({ pageParam }) =>
      commentApi.getCommentsByPageId(
        storyId,
        pageId,
        pageParam,
        limit,
        sortDir,
      ),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
    ...cacheTime,
    enabled: (enabled ?? true) && !!storyId && !!pageId,
  });
};

// --- Mutations ---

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
        queryKey: commentKeys.byPage(variables.storyId, variables.pageId),
      });
      toast.success(data.message);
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
        queryKey: commentKeys.byPage(variables.storyId, variables.pageId),
      });
      toast.success(data.message);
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
        queryKey: commentKeys.byPage(variables.storyId, variables.pageId),
      });
      toast.success(data.message);
    },
    onError: (error) => {
      console.error("Delete comment error:", error);
      toast.error("Failed to delete comment");
    },
  });
};
