import { ApiResponse, PaginatedResponse } from "@/src/types/Response.type";
import api from "@/src/services/api/api";
import { Comment } from "@/src/types/Story.type";

export const commentApi = {
  getCommentsByPageId: (
    storyId: number,
    pageId: number,
    page: number = 1,
    limit: number = 10,
    sortDir: "ASC" | "DESC" = "ASC",
  ) => {
    return api.get<PaginatedResponse<Comment[]>>(
      `/stories/${storyId}/pages/${pageId}/comments`,
      { params: { page, limit, sortDir } },
    );
  },

  getRepliesByCommentId: (
    storyId: number,
    pageId: number,
    commentId: number,
    page: number = 1,
    limit: number = 10,
    sortDir: "ASC" | "DESC" = "ASC",
  ) => {
    return api.get<PaginatedResponse<Comment[]>>(
      `/stories/${storyId}/pages/${pageId}/comments/${commentId}/replies`,
      { params: { page, limit, sortDir } },
    );
  },

  createComment: (
    storyId: number,
    pageId: number,
    content: string,
    parentId?: number,
  ) => {
    return api.post<ApiResponse<Comment>>(
      `/stories/${storyId}/pages/${pageId}/comments`,
      { content, parentId },
    );
  },

  updateComment: (
    storyId: number,
    pageId: number,
    commentId: number,
    content: string,
  ) => {
    return api.patch<ApiResponse>(
      `/stories/${storyId}/pages/${pageId}/comments/${commentId}`,
      { content },
    );
  },

  deleteComment: (storyId: number, pageId: number, commentId: number) => {
    return api.delete<ApiResponse>(
      `/stories/${storyId}/pages/${pageId}/comments/${commentId}`,
    );
  },

  toggleLike: (storyId: number, pageId: number, commentId: number) => {
    return api.post<ApiResponse>(
      `/stories/${storyId}/pages/${pageId}/comments/${commentId}/like`,
    );
  },
};
