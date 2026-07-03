"use client";

import {
  useMutation,
  useQuery,
  useInfiniteQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { storyApi } from "@/src/services/api/story/story.api";
import {
  CreateStoryFormDataWithFiles,
  EditStoryFormData,
} from "@/src/services/validation/story/story.schema";
import toast from "react-hot-toast";
import { indexFile } from "@/src/lib/story/utils";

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
  draftLists: () => [...storyKeys.all, "drafts"] as const,
  draftList: (page: number, limit: number, sortDir: "ASC" | "DESC") =>
    [...storyKeys.draftLists(), { page, limit, sortDir }] as const,
  infiniteDraftLists: () => [...storyKeys.all, "drafts", "infinite"] as const,
  infiniteDraftList: (limit: number, sortDir: "ASC" | "DESC") =>
    [...storyKeys.infiniteDraftLists(), { limit, sortDir }] as const,
  popularLists: () => [...storyKeys.all, "popular"] as const,
  popularList: (page: number, limit: number, sortDir: "ASC" | "DESC") =>
    [...storyKeys.popularLists(), { page, limit, sortDir }] as const,
  likedLists: () => [...storyKeys.all, "liked"] as const,
  likedList: (page: number, limit: number, sortDir: "ASC" | "DESC") =>
    [...storyKeys.likedLists(), { page, limit, sortDir }] as const,
  infiniteLikedLists: () => [...storyKeys.all, "liked", "infinite"] as const,
  infiniteLikedList: (limit: number, sortDir: "ASC" | "DESC") =>
    [...storyKeys.infiniteLikedLists(), { limit, sortDir }] as const,
  details: () => [...storyKeys.all, "detail"] as const,
  detail: (id: number) => [...storyKeys.details(), id] as const,
};

export const useCreateStory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateStoryFormDataWithFiles) => {
      const formData = new FormData();

      const pagesPayload = data.pages.map(({ media, ...rest }, i) => {
        const file = media as File;
        formData.append("media", indexFile(file, i));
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
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: storyKeys.all });
      toast.success(data.message);
    },
    onError: (error) => {
      console.error("Create story error:", error);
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

export interface UseDraftsInfiniteParams {
  limit?: number;
  sortDir?: "ASC" | "DESC";
  enabled?: boolean;
}

export const useDraftsInfinite = ({
  limit = 20,
  sortDir = "DESC",
  enabled,
}: UseDraftsInfiniteParams = {}) => {
  return useInfiniteQuery({
    queryKey: storyKeys.infiniteDraftList(limit, sortDir),
    queryFn: ({ pageParam }) =>
      storyApi.getDraftsPaginated(pageParam, limit, sortDir),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
    ...cacheTime,
    enabled,
  });
};

export interface UsePopularStoriesParams {
  page?: number;
  limit?: number;
  sortDir?: "ASC" | "DESC";
  enabled?: boolean;
}

export const usePopularStoriesPaginated = ({
  page = 1,
  limit = 10,
  sortDir = "DESC",
  enabled,
}: UsePopularStoriesParams = {}) => {
  return useQuery({
    queryKey: storyKeys.popularList(page, limit, sortDir),
    queryFn: () => storyApi.getPopularStoriesPaginated(page, limit, sortDir),
    ...cacheTime,
    enabled,
  });
};

export interface UseLikedStoriesInfiniteParams {
  limit?: number;
  sortDir?: "ASC" | "DESC";
  enabled?: boolean;
}

export const useLikedStoriesInfinite = ({
  limit = 20,
  sortDir = "DESC",
  enabled,
}: UseLikedStoriesInfiniteParams = {}) => {
  return useInfiniteQuery({
    queryKey: storyKeys.infiniteLikedList(limit, sortDir),
    queryFn: ({ pageParam }) =>
      storyApi.getLikedStoriesPaginated(pageParam, limit, sortDir),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
    ...cacheTime,
    enabled,
  });
};

export const useDeleteStory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => storyApi.deleteStory(id),
    onSuccess: (data, id) => {
      queryClient.invalidateQueries({ queryKey: storyKeys.all });
      queryClient.removeQueries({ queryKey: storyKeys.detail(id) });
      toast.success(data.message);
    },
    onError: (error) => {
      console.error("Delete story error:", error);
      toast.error("Failed to delete story");
    },
  });
};

export const useUpdateStory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: EditStoryFormData }) => {
      const formData = new FormData();

      const pagesPayload = data.pages.map((page, i) => ({
        id: page.id,
        title: page.title,
        description: page.description || undefined,
        order: i + 1,
        replaceMedia: page.media !== null,
      }));

      formData.append("pages", JSON.stringify(pagesPayload));

      if (data.isDraft !== undefined) {
        formData.append("isDraft", String(data.isDraft));
      }

      data.pages.forEach((page, i) => {
        if (page.media) {
          formData.append("media", indexFile(page.media, i));
        }
      });

      return storyApi.updateStory(id, formData);
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({
        queryKey: storyKeys.detail(variables.id),
      });
      queryClient.invalidateQueries({ queryKey: storyKeys.all });
      toast.success(data.message);
    },
    onError: (error) => {
      console.error("Update story error:", error);
    },
  });
};

export const usePublishStory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      pages,
    }: {
      id: number;
      pages: {
        id: number;
        title: string;
        description?: string;
        order: number;
      }[];
    }) => {
      const formData = new FormData();

      const pagesPayload = pages.map((page, i) => ({
        id: page.id,
        title: page.title,
        description: page.description || undefined,
        order: i + 1,
        replaceMedia: false,
      }));

      formData.append("pages", JSON.stringify(pagesPayload));
      formData.append("isDraft", "false");

      return storyApi.updateStory(id, formData);
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({
        queryKey: storyKeys.detail(variables.id),
      });
      queryClient.invalidateQueries({ queryKey: storyKeys.all });
      toast.success(data.message);
    },
    onError: (error) => {
      console.error("Publish story error:", error);
      toast.error("Failed to publish story");
    },
  });
};
