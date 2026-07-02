"use client";

import { cn } from "@/src/lib/utils";
import { Loader } from "@/src/components/atom/Loader";
import { ErrorMessage } from "@/src/components/atom/ErrorMessage";
import { InfiniteScrollSentinel } from "@/src/components/atom/InfiniteScrollSentinel";
import { NotificationListItem } from "@/src/components/molecule/notification/NotificationListItem";
import { useNotificationsInfinite } from "@/src/hooks/notification/useNotification";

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
      {notifications.map((notification) => (
        <NotificationListItem
          key={notification.id}
          notification={notification}
        />
      ))}
      <InfiniteScrollSentinel
        onIntersect={fetchNextPage}
        isLoading={isFetchingNextPage}
        enabled={canLoadMore}
      />
    </div>
  );
}
