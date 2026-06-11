"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { storyApi } from "../services/api/story/story.api";
import { CreateStoryFormData } from "../services/validation/story/story.schema";
import toast from "react-hot-toast";

export const storyKeys = {
  all: ["story"] as const,
  lists: () => [...storyKeys.all, "list"] as const,
  list: (page: number, limit: number, sortDir: "ASC" | "DESC") =>
    [...storyKeys.lists(), { page, limit, sortDir }] as const,
  details: () => [...storyKeys.all, "detail"] as const,
  detail: (id: number) => [...storyKeys.details(), id] as const,
};

export const useCreateStory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: { data: CreateStoryFormData; medias: File[] }) =>
      storyApi.createStory(payload.data, payload.medias),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: storyKeys.lists() });
      toast.success("Story created successfully");
    },
    onError: (error) => {
      console.error("Create story error:", error);
      toast.error("Failed to create story");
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
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 10, // 10 minutes
  });
};

export const useStory = (id: number) => {
  return useQuery({
    queryKey: storyKeys.detail(id),
    queryFn: () => storyApi.getStory(id),
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 10, // 10 minutes
  });
};
