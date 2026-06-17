"use client";

import {
  useMutation,
  useQuery,
  useInfiniteQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { storyApi } from "../services/api/story/story.api";
import { CreateStoryFormDataWithFiles } from "../services/validation/story/story.schema";
import toast from "react-hot-toast";
import { StoryPageFormData } from "../services/validation/story/page.schema";

const cacheTime = {
  staleTime: 1000 * 60 * 5, //5min
  gcTime: 1000 * 60 * 10,
};

export const storyKeys = {
  all: ["story"] as const,
  lists: () => [...storyKeys.all, "list"] as const,
  list: (page: number, limit: number, sortDir: "ASC" | "DESC") =>
    [...storyKeys.lists(), { page, limit, sortDir }] as const,
  infiniteLists: () => [...storyKeys.all, "list", "infinite"] as const,
  infiniteList: (limit: number, sortDir: "ASC" | "DESC") =>
    [...storyKeys.infiniteLists(), { limit, sortDir }] as const,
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

export const useStoriesPaginated = (
  page: number = 1,
  limit: number = 10,
  sortDir: "ASC" | "DESC" = "DESC",
) => {
  return useQuery({
    queryKey: storyKeys.list(page, limit, sortDir),
    queryFn: () => storyApi.getStoriesPaginated(page, limit, sortDir),
    ...cacheTime,
  });
};

export const useStoriesInfinite = (
  limit: number = 20,
  sortDir: "ASC" | "DESC" = "DESC",
) => {
  return useInfiniteQuery({
    queryKey: storyKeys.infiniteList(limit, sortDir),
    queryFn: ({ pageParam }) =>
      storyApi.getStoriesPaginated(pageParam, limit, sortDir),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
    ...cacheTime,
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
