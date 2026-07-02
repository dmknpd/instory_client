import { ApiResponse, PaginatedResponse } from "@/src/types/Response.type";
import api from "@/src/services/api/api";
import type { Notification } from "@/src/types/Notification.type";

export const notificationApi = {
  getNotificationsPaginated: async (page: number = 1, limit: number = 20) => {
    const { data } = await api.get<PaginatedResponse<Notification[]>>(
      "/notifications",
      { params: { page, limit } },
    );
    return data;
  },

  getUnreadCount: async () => {
    const { data } = await api.get<ApiResponse<{ count: number }>>(
      "/notifications/unread-count",
    );
    return data;
  },

  markAsRead: async (id: number) => {
    const { data } = await api.patch<ApiResponse>(`/notifications/${id}/read`);
    return data;
  },

  markAllAsRead: async () => {
    const { data } = await api.patch<ApiResponse>("/notifications/read-all");
    return data;
  },
};
