"use client";

import { cn } from "@/src/lib/utils";
import { Loader } from "@/src/components/atom/Loader";
import { ErrorMessage } from "@/src/components/atom/ErrorMessage";
import { InfiniteScrollSentinel } from "@/src/components/atom/InfiniteScrollSentinel";
import { NotificationListItem } from "@/src/components/molecule/notification/NotificationListItem";
import {
  useMarkAllAsRead,
  useNotificationsInfinite,
  useUnreadCount,
} from "@/src/hooks/notification/useNotification";
import { Button } from "../../ui/button";
import { CheckCheckIcon } from "lucide-react";

interface NotificationListProps {
  className?: string;
  limit?: number;
}

export function NotificationList({
  className,
  limit = 20,
}: NotificationListProps) {
  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useNotificationsInfinite({ limit });

  const { data: unreadData } = useUnreadCount();
  const unreadCount = unreadData?.data?.count ?? 0;

  const { mutateAsync: markAllAsRead, isPending } = useMarkAllAsRead();

  if (isLoading) return <Loader variant="inline" />;

  if (error)
    return (
      <ErrorMessage message="Failed to load notifications" variant="inline" />
    );

  const notifications = data?.pages.flatMap((page) => page.data) ?? [];
  const canLoadMore = hasNextPage && !isFetchingNextPage;

  if (notifications.length === 0) {
    return (
      <p className="text-sm text-muted-foreground text-center py-4">
        No notifications yet
      </p>
    );
  }

  return (
    <div className={cn("flex flex-col", className)}>
      <div className="py-3">
        <div className="flex items-center justify-between gap-2 px-3">
          <h3 className="font-semibold">Notifications</h3>
          {unreadCount > 0 && (
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">
                {unreadCount} unread
              </span>

              <Button
                variant="secondary"
                size="sm"
                className="h-7 px-2 text-xs gap-1.5"
                isLoading={isPending}
                onClick={() => markAllAsRead()}
              >
                <CheckCheckIcon className="size-3.5" />
                Mark all as read
              </Button>
            </div>
          )}
        </div>
      </div>

      <ul className="space-y-1">
        {notifications.map((notification) => (
          <li key={notification.id}>
            <NotificationListItem notification={notification} />
          </li>
        ))}
      </ul>

      <InfiniteScrollSentinel
        onIntersect={fetchNextPage}
        isLoading={isFetchingNextPage}
        enabled={canLoadMore}
      />
      {!hasNextPage && notifications.length > 0 && (
        <p className="text-center text-muted-foreground py-4 text-sm">
          All notifications loaded
        </p>
      )}
    </div>
  );
}
