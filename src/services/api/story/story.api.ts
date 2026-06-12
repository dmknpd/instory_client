import { ApiResponse } from "../../../types/Response.type";
import api from "../api";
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
  /** Accepts a ready FormData — the hook builds it */
  createStory: (formData: FormData) =>
    api.post<ApiResponse>("/stories", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),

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
