"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { pageApi } from "@/src/services/api/story/page.api";
import { storyKeys } from "@/src/hooks/story/useStory";
import toast from "react-hot-toast";
import { UpdateStoryPageFormData } from "@/src/services/validation/story/page.schema";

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
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({
        queryKey: storyKeys.detail(variables.storyId),
      });
      queryClient.invalidateQueries({ queryKey: storyKeys.all });
      toast.success(data.data.message);
    },
    onError: (error) => {
      console.error("Delete page error:", error);
      toast.error("Failed to delete page");
    },
  });
};

export const useUpdatePage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      storyId,
      id,
      data,
    }: {
      storyId: number;
      id: number;
      data: UpdateStoryPageFormData;
    }) => {
      const formData = new FormData();

      if (data.title !== undefined) {
        formData.append("title", data.title);
      }
      if (data.description !== undefined) {
        formData.append("description", data.description);
      }
      if (data.order !== undefined) {
        formData.append("order", String(data.order));
      }
      if (data.media) {
        formData.append("media", data.media);
      }

      return pageApi.updatePage(storyId, id, formData);
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({
        queryKey: storyKeys.detail(variables.storyId),
      });
      queryClient.invalidateQueries({ queryKey: storyKeys.all });
      toast.success(data.data.message);
    },
    onError: (error) => {
      console.error("Update page error:", error);
      toast.error("Failed to update page");
    },
  });
};
