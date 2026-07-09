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

  getRepliesByCommentId: async (
    storyId: number,
    pageId: number,
    commentId: number,
    page: number = 1,
    limit: number = 10,
    sortDir: "ASC" | "DESC" = "ASC",
  ) => {
    const { data } = await api.get<PaginatedResponse<Comment[]>>(
      `/stories/${storyId}/pages/${pageId}/comments/${commentId}/replies`,
      { params: { page, limit, sortDir } },
    );

    return data;
  },

  createComment: async (
    storyId: number,
    pageId: number,
    content: string,
    parentId?: number,
  ) => {
    const { data } = await api.post<ApiResponse<Comment>>(
      `/stories/${storyId}/pages/${pageId}/comments`,
      { content, parentId },
    );
    return data;
  },

  updateComment: async (
    storyId: number,
    pageId: number,
    commentId: number,
    content: string,
  ) => {
    const { data } = await api.patch<ApiResponse>(
      `/stories/${storyId}/pages/${pageId}/comments/${commentId}`,
      { content },
    );
    return data;
  },

  deleteComment: async (storyId: number, pageId: number, commentId: number) => {
    const { data } = await api.delete<ApiResponse>(
      `/stories/${storyId}/pages/${pageId}/comments/${commentId}`,
    );
    return data;
  },

  toggleLike: async (storyId: number, pageId: number, commentId: number) => {
    const { data } = await api.post<ApiResponse>(
      `/stories/${storyId}/pages/${pageId}/comments/${commentId}/like`,
    );
    return data;
  },
};
