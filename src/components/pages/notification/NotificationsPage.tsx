"use client";

import { NotificationList } from "@/src/components/molecule/notification/NotificationList";
import { useUnreadCount } from "@/src/hooks/notification/useNotification";

export function NotificationsPage() {
  const { data: unreadData } = useUnreadCount();
  const unreadCount = unreadData?.data?.count ?? 0;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Notifications</h1>
        {unreadCount > 0 && (
          <span className="text-sm text-muted-foreground">
            {unreadCount} unread
          </span>
        )}
      </div>
      <NotificationList />
    </div>
  );
}
