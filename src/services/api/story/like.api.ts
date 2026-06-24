import { ApiResponse } from "@/src/types/Response.type";
import api from "@/src/services/api/api";

export const likeApi = {
  toggleLike: async (storyId: number) => {
    const { data } = await api.post<ApiResponse>(`/stories/${storyId}/like`);
    return data;
  },
};
