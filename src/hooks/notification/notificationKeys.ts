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
