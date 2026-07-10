import { ApiResponse } from "@/src/types/Response.type";
import api from "@/src/services/api/api";

export const likeApi = {
  toggleLike: (storyId: number) => {
    return api.post<ApiResponse>(`/stories/${storyId}/like`);
  },
};
