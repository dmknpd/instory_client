"use client";

import {
  useMutation,
  useQuery,
  useInfiniteQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { storyApi } from "@/src/services/api/story/story.api";
import { CreateStoryFormDataWithFiles } from "@/src/services/validation/story/story.schema";
import toast from "react-hot-toast";
import { StoryPageFormData } from "@/src/services/validation/story/page.schema";

const cacheTime = {
  staleTime: 1000 * 60 * 5, //5min
  gcTime: 1000 * 60 * 10,
};

export const storyKeys = {
  all: ["story"] as const,
  lists: () => [...storyKeys.all, "list"] as const,
  list: (
    page: number,
    limit: number,
    sortDir: "ASC" | "DESC",
    userId?: number,
  ) => [...storyKeys.lists(), { page, limit, sortDir, userId }] as const,
  infiniteLists: () => [...storyKeys.all, "list", "infinite"] as const,
  infiniteList: (limit: number, sortDir: "ASC" | "DESC", userId?: number) =>
    [...storyKeys.infiniteLists(), { limit, sortDir, userId }] as const,
  details: () => [...storyKeys.all, "detail"] as const,
  detail: (id: number) => [...storyKeys.details(), id] as const,
};

export const useCreateStory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateStoryFormDataWithFiles) => {
      const formData = new FormData();

      const pagesPayload = data.pages.map(({ media, ...rest }) => {
        // media is guaranteed non-null by zod superRefine before reaching here
        formData.append("media", media as File);
        return rest;
      });
      formData.append("pages", JSON.stringify(pagesPayload));

      if (data.isDraft) {
        formData.append("isDraft", "true");
      }
      if (data.parentId) {
        formData.append("parentId", String(data.parentId));
      }

      return storyApi.createStory(formData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: storyKeys.all });
      toast.success("Story created successfully");
    },
    onError: (error) => {
      console.error("Create story error:", error);
    },
  });
};

export const useCreatePage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      storyId,
      data,
    }: {
      storyId: number;
      data: StoryPageFormData;
    }) => {
      const formData = new FormData();

      formData.append("title", data.title);
      if (data.description) {
        formData.append("description", data.description);
      }
      formData.append("order", String(data.order));
      if (data.media) {
        formData.append("media", data.media);
      }

      return storyApi.createStoryPage(storyId, formData);
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({
        queryKey: storyKeys.detail(variables.storyId),
      });
      queryClient.invalidateQueries({ queryKey: storyKeys.all });
      toast.success(data.data.message);
    },
    onError: (error) => {
      console.error("Create page error:", error);
      toast.error("Failed to create page");
    },
  });
};

export interface UseStoriesPaginatedParams {
  page?: number;
  limit?: number;
  sortDir?: "ASC" | "DESC";
  userId?: number;
  enabled?: boolean;
}

export const useStoriesPaginated = ({
  page = 1,
  limit = 10,
  sortDir = "DESC",
  userId,
  enabled,
}: UseStoriesPaginatedParams = {}) => {
  return useQuery({
    queryKey: storyKeys.list(page, limit, sortDir, userId),
    queryFn: () => storyApi.getStoriesPaginated(page, limit, sortDir, userId),
    ...cacheTime,
    enabled,
  });
};

export interface UseStoriesInfiniteParams {
  limit?: number;
  sortDir?: "ASC" | "DESC";
  userId?: number;
  enabled?: boolean;
}

export const useStoriesInfinite = ({
  limit = 20,
  sortDir = "DESC",
  userId,
  enabled,
}: UseStoriesInfiniteParams = {}) => {
  return useInfiniteQuery({
    queryKey: storyKeys.infiniteList(limit, sortDir, userId),
    queryFn: ({ pageParam }) =>
      storyApi.getStoriesPaginated(pageParam, limit, sortDir, userId),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
    ...cacheTime,
    enabled,
  });
};

export const useStory = (
  id: number | undefined,
  options?: { enabled?: boolean },
) => {
  return useQuery({
    queryKey: storyKeys.detail(id!),
    queryFn: () => storyApi.getStory(id!),
    enabled: (options?.enabled ?? true) && !!id,
    ...cacheTime,
  });
};

export const useDeleteStory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => storyApi.deleteStory(id),
    onSuccess: (data, id) => {
      queryClient.invalidateQueries({ queryKey: storyKeys.all });
      queryClient.removeQueries({ queryKey: storyKeys.detail(id) });
      toast.success(data.data.message);
    },
    onError: (error) => {
      console.error("Delete story error:", error);
      toast.error("Failed to delete story");
    },
  });
};
