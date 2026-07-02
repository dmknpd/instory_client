"use client";

import Link from "next/link";
import type { Notification } from "@/src/types/Notification.type";
import { Avatar } from "@/src/components/molecule/user/Avatar";
import { useMarkAsRead } from "@/src/hooks/notification/useNotification";
import { NOTIFICATION_TEXT, timeAgo } from "@/src/lib/notification/utils";

interface NotificationListItemProps {
  notification: Notification;
}

export function NotificationListItem({
  notification,
}: NotificationListItemProps) {
  const { id, actor, type, story, createdAt, isRead } = notification;
  const { mutate: markAsRead } = useMarkAsRead();

  const handleClick = () => {
    if (!isRead) {
      markAsRead(id);
    }
  };

  return (
    <Link
      href={`/stories/${story.id}`}
      onClick={handleClick}
      className="flex items-start gap-3 p-4 rounded-md transition-colors hover:bg-accent hover:no-underline bg-accent/50"
    >
      <Avatar user={actor} size={36} />

      <div className="flex-1 min-w-0">
        <p className="text-sm">
          <span className="font-semibold">{actor.username}</span>{" "}
          <span className="text-muted-foreground">
            {NOTIFICATION_TEXT[type]}
          </span>
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">
          {timeAgo(createdAt)}
        </p>
      </div>

      {!isRead && (
        <div className="shrink-0 mt-1.5 size-2 rounded-full bg-blue-500" />
      )}
    </Link>
  );
}
