import { ApiResponse, PaginatedResponse } from "@/src/types/Response.type";
import api from "@/src/services/api/api";
import type { Notification } from "@/src/types/Notification.type";

export const notificationApi = {
  getNotificationsPaginated: (page: number = 1, limit: number = 20) => {
    return api.get<PaginatedResponse<Notification[]>>("/notifications", {
      params: { page, limit },
    });
  },

  getUnreadCount: () => {
    return api.get<ApiResponse<{ count: number }>>(
      "/notifications/unread-count",
    );
  },

  markAsRead: (id: number) => {
    return api.patch<ApiResponse>(`/notifications/${id}/read`);
  },

  markAllAsRead: () => {
    return api.patch<ApiResponse>("/notifications/read-all");
  },
};
