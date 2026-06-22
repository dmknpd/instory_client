import { ApiResponse, PaginatedResponse } from "@/src/types/Response.type";
import api from "@/src/services/api/api";
import { Comment } from "@/src/types/Story.type";

export const commentApi = {
  getCommentsByPageId: async (
    storyId: number,
    pageId: number,
    page: number = 1,
    limit: number = 10,
    sortDir: "ASC" | "DESC" = "ASC",
  ) => {
    const { data } = await api.get<PaginatedResponse<Comment[]>>(
      `/stories/${storyId}/pages/${pageId}/comments`,
      { params: { page, limit, sortDir } },
    );

    return data;
  },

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
