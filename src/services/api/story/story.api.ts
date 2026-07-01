import { ApiResponse, PaginatedResponse } from "@/src/types/Response.type";
import api from "@/src/services/api/api";
import type { Story } from "@/src/types/Story.type";

export const storyApi = {
  createStory: async (formData: FormData) => {
    const { data } = await api.post<ApiResponse<{ id: number }>>(
      "/stories",
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      },
    );

    return data;
  },

  getStoriesPaginated: async (
    page: number = 1,
    limit: number = 10,
    sortDir: "ASC" | "DESC" = "DESC",
    userId?: number,
  ) => {
    const { data } = await api.get<PaginatedResponse<Story[]>>("/stories", {
      params: { page, limit, sortDir, userId },
    });

    return data;
  },

  getStory: async (id: number) => {
    const { data } = await api.get<ApiResponse<Story>>(`/stories/${id}`);

    return data;
  },

  getDraftsPaginated: async (
    page: number = 1,
    limit: number = 10,
    sortDir: "ASC" | "DESC" = "DESC",
  ) => {
    const { data } = await api.get<PaginatedResponse<Story[]>>(
      "/stories/drafts",
      {
        params: { page, limit, sortDir },
      },
    );

    return data;
  },

  getPopularStoriesPaginated: async (
    page: number = 1,
    limit: number = 10,
    sortDir: "ASC" | "DESC" = "DESC",
  ) => {
    const { data } = await api.get<PaginatedResponse<Story[]>>(
      "/stories/popular",
      { params: { page, limit, sortDir } },
    );

    return data;
  },

  getLikedStoriesPaginated: async (
    page: number = 1,
    limit: number = 10,
    sortDir: "ASC" | "DESC" = "DESC",
  ) => {
    const { data } = await api.get<PaginatedResponse<Story[]>>(
      "/stories/liked",
      {
        params: { page, limit, sortDir },
      },
    );

    return data;
  },

  deleteStory: async (id: number) => {
    const { data } = await api.delete<ApiResponse>(`/stories/${id}`);
    return data;
  },

  updateStory: async (id: number, formData: FormData) => {
    const { data } = await api.patch<ApiResponse>(`/stories/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data;
  },
};
