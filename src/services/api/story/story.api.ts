import { ApiResponse } from "../../../types/Response.type";
import api from "../api";
import { CreateStoryFormData } from "../../validation/story/story.schema";
import type { Story } from "../../../types/story";

export interface PaginatedResponse<T> extends ApiResponse<T> {
  pagination: {
    total: number;
    page: number;
    totalPages: number;
    limit: number;
  };
}

export const storyApi = {
  createStory: (payload: CreateStoryFormData, medias: File[]) => {
    const formData = new FormData();
    formData.append("pages", JSON.stringify(payload.pages));
    if (payload.isDraft !== undefined) {
      formData.append("isDraft", String(payload.isDraft));
    }
    if (payload.parentId !== undefined) {
      formData.append("parentId", String(payload.parentId));
    }

    medias.forEach((file) => {
      formData.append("media", file);
    });

    return api.post<ApiResponse>("/stories", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  getStoriesPaginated: (
    page: number = 1,
    limit: number = 10,
    sortDir: "ASC" | "DESC" = "DESC",
  ) =>
    api.get<PaginatedResponse<Story[]>>("/stories", {
      params: { page, limit, sortDir },
    }),

  getStory: (id: number) => api.get<ApiResponse<Story>>(`/stories/${id}`),
};
