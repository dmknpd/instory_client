import { ApiResponse, PaginatedResponse } from "@/src/types/Response.type";
import api from "@/src/services/api/api";
import type { Story } from "@/src/types/Story.type";

export const storyApi = {
  createStory: (formData: FormData) => {
    return api.post<ApiResponse<{ id: number }>>("/stories", formData);
  },

  getStoriesPaginated: (
    page: number = 1,
    limit: number = 10,
    sortDir: "ASC" | "DESC" = "DESC",
    userId?: number,
  ) => {
    return api.get<PaginatedResponse<Story[]>>("/stories", {
      params: { page, limit, sortDir, userId },
    });
  },

  getStory: (id: number) => {
    return api.get<ApiResponse<Story>>(`/stories/${id}`);
  },

  getDraftsPaginated: (
    page: number = 1,
    limit: number = 10,
    sortDir: "ASC" | "DESC" = "DESC",
  ) => {
    return api.get<PaginatedResponse<Story[]>>("/stories/drafts", {
      params: { page, limit, sortDir },
    });
  },

  getPopularStoriesPaginated: (
    page: number = 1,
    limit: number = 10,
    sortDir: "ASC" | "DESC" = "DESC",
  ) => {
    return api.get<PaginatedResponse<Story[]>>("/stories/popular", {
      params: { page, limit, sortDir },
    });
  },

  getLikedStoriesPaginated: (
    page: number = 1,
    limit: number = 10,
    sortDir: "ASC" | "DESC" = "DESC",
  ) => {
    return api.get<PaginatedResponse<Story[]>>("/stories/liked", {
      params: { page, limit, sortDir },
    });
  },

  deleteStory: (id: number) => {
    return api.delete<ApiResponse>(`/stories/${id}`);
  },

  updateStory: (id: number, formData: FormData) => {
    return api.patch<ApiResponse>(`/stories/${id}`, formData);
  },
};
