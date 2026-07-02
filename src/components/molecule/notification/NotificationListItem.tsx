"use client";

import Link from "next/link";
import type { Notification } from "@/src/types/Notification.type";
import { Avatar } from "@/src/components/molecule/user/Avatar";
import { useMarkAsRead } from "@/src/hooks/notification/useNotification";

const NOTIFICATION_TEXT: Record<Notification["type"], string> = {
  like: "liked your story",
  comment: "commented on your story",
  story_reply: "replied to your story",
};

function timeAgo(date: string): string {
  const now = Date.now();
  const diff = now - new Date(date).getTime();
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) return `${days}d ago`;
  if (hours > 0) return `${hours}h ago`;
  if (minutes > 0) return `${minutes}m ago`;
  return "just now";
}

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
