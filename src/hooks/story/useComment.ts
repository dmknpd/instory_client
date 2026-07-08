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
  byReplies: (storyId: number, pageId: number, commentId: number) =>
    [...commentKeys.byPage(storyId, pageId), "replies", commentId] as const,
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

// --- Infinite query for comment replies ---
export interface UseRepliesInfiniteParams {
  storyId: number;
  pageId: number;
  commentId: number;
  limit?: number;
  sortDir?: "ASC" | "DESC";
  enabled?: boolean;
}

export const useRepliesInfinite = ({
  storyId,
  pageId,
  commentId,
  limit = 10,
  sortDir = "ASC",
  enabled,
}: UseRepliesInfiniteParams) => {
  return useInfiniteQuery({
    queryKey: [
      ...commentKeys.byReplies(storyId, pageId, commentId),
      { limit, sortDir },
    ],
    queryFn: ({ pageParam }) =>
      commentApi.getRepliesByCommentId(
        storyId,
        pageId,
        commentId,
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
    enabled: (enabled ?? true) && !!storyId && !!pageId && !!commentId,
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
      parentId,
    }: {
      storyId: number;
      pageId: number;
      content: string;
      parentId?: number;
    }) => commentApi.createComment(storyId, pageId, content, parentId),
    onSuccess: (data, variables) => {
      const { id: pageId } = data.data.page!;
      const { id: storyId } = data.data.page!.story;

      // Invalidate root comments (replyCount may have changed)
      queryClient.invalidateQueries({
        queryKey: commentKeys.byPage(storyId, pageId),
      });

      // If replying, also invalidate that comment's replies list
      if (variables.parentId) {
        queryClient.invalidateQueries({
          queryKey: commentKeys.byReplies(
            storyId,
            pageId,
            variables.parentId,
          ),
        });
      }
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
      parentId,
    }: {
      storyId: number;
      pageId: number;
      commentId: number;
      content: string;
      parentId?: number | null;
    }) => commentApi.updateComment(storyId, pageId, commentId, content),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: commentKeys.byPage(variables.storyId, variables.pageId),
      });
      if (variables.parentId) {
        queryClient.invalidateQueries({
          queryKey: commentKeys.byReplies(
            variables.storyId,
            variables.pageId,
            variables.parentId,
          ),
        });
      }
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
      parentId,
    }: {
      storyId: number;
      pageId: number;
      commentId: number;
      parentId?: number | null;
    }) => commentApi.deleteComment(storyId, pageId, commentId),
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: commentKeys.byPage(variables.storyId, variables.pageId),
      });
      if (variables.parentId) {
        queryClient.invalidateQueries({
          queryKey: commentKeys.byReplies(
            variables.storyId,
            variables.pageId,
            variables.parentId,
          ),
        });
      }
    },
    onError: (error) => {
      console.error("Delete comment error:", error);
      toast.error("Failed to delete comment");
    },
  });
};
