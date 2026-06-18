import { ApiResponse } from "@/src/types/Response.type";
import api from "@/src/services/api/api";

export const pageApi = {
  updatePage: (storyId: number, id: number, formData: FormData) =>
    api.patch<ApiResponse>(`/stories/${storyId}/pages/${id}`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),

  deletePage: (storyId: number, id: number) =>
    api.delete<ApiResponse>(`/stories/${storyId}/pages/${id}`),
};
