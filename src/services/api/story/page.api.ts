import { ApiResponse } from "@/src/types/Response.type";
import api from "@/src/services/api/api";

export const pageApi = {
  deletePage: async (storyId: number, id: number) => {
    const { data } = await api.delete<ApiResponse>(`/stories/${storyId}/pages/${id}`);
    return data;
  },
};
