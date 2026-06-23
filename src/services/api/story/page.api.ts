import { ApiResponse } from "@/src/types/Response.type";
import api from "@/src/services/api/api";

export const pageApi = {
  deletePage: (storyId: number, id: number) =>
    api.delete<ApiResponse>(`/stories/${storyId}/pages/${id}`),
};
