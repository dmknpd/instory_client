"use client";

import {
  useInfiniteQuery,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import toast from "react-hot-toast";

import { notificationApi } from "@/src/services/api/notification/notification.api";
import type { Notification } from "@/src/types/Notification.type";
import { NotificationToast } from "@/src/components/molecule/notification/NotificationToast";
import { storyKeys } from "@/src/hooks/story/useStory";
import { commentKeys } from "@/src/hooks/story/useComment";

const cacheTime = {
  staleTime: 1000 * 60 * 2, // 2 min
  gcTime: 1000 * 60 * 5, // 5 min
};

export const notificationKeys = {
  all: ["notification"] as const,
  lists: () => [...notificationKeys.all, "list"] as const,
  list: (page: number, limit: number) =>
    [...notificationKeys.lists(), { page, limit }] as const,
  infiniteLists: () => [...notificationKeys.all, "list", "infinite"] as const,
  infiniteList: (limit: number) =>
    [...notificationKeys.infiniteLists(), { limit }] as const,
  unreadCount: () => [...notificationKeys.all, "unread-count"] as const,
};

export interface UseNotificationsInfiniteParams {
  limit?: number;
  enabled?: boolean;
}

export const useNotificationsInfinite = ({
  limit = 20,
  enabled = true,
}: UseNotificationsInfiniteParams = {}) => {
  return useInfiniteQuery({
    queryKey: notificationKeys.infiniteList(limit),
    queryFn: ({ pageParam }) =>
      notificationApi.getNotificationsPaginated(pageParam, limit),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
    ...cacheTime,
    enabled,
  });
};

export const useUnreadCount = (enabled = true) => {
  return useQuery({
    queryKey: notificationKeys.unreadCount(),
    queryFn: () => notificationApi.getUnreadCount(),
    enabled,
  });
};

export const useMarkAsRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => notificationApi.markAsRead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: notificationKeys.all });
    },
    onError: (error) => {
      console.error("Mark as read error:", error);
      toast.error("Failed to mark notification as read");
    },
  });
};

export const useMarkAllAsRead = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => notificationApi.markAllAsRead(),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: notificationKeys.all });
      toast.success(data.message);
    },
    onError: (error) => {
      console.error("Mark all as read error:", error);
      toast.error("Failed to mark all as read");
    },
  });
};

export const useOnNotification = () => {
  const queryClient = useQueryClient();

  return (notification: Notification) => {
    toast.custom((t) => (
      <NotificationToast t={t} notification={notification} />
    ));
    queryClient.invalidateQueries({ queryKey: notificationKeys.all });
    queryClient.invalidateQueries({
      queryKey: storyKeys.detail(notification.story.id),
    });
    queryClient.invalidateQueries({
      queryKey: commentKeys.byStory(notification.story.id),
    });
  };
};
