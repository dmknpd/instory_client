import { ApiResponse } from "@/src/types/Response.type";
import api from "@/src/services/api/api";

export const commentApi = {
  createComment: (storyId: number, pageId: number, content: string) =>
    api.post<ApiResponse>(`/stories/${storyId}/pages/${pageId}/comments`, {
      content,
    }),

  updateComment: (
    storyId: number,
    pageId: number,
    commentId: number,
    content: string,
  ) =>
    api.patch<ApiResponse>(
      `/stories/${storyId}/pages/${pageId}/comments/${commentId}`,
      { content },
    ),

  deleteComment: (storyId: number, pageId: number, commentId: number) =>
    api.delete<ApiResponse>(
      `/stories/${storyId}/pages/${pageId}/comments/${commentId}`,
    ),
};
