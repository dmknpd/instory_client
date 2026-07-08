import type { NotificationType } from "@/src/types/Notification.type";

/**
 * Human-readable action text for each notification type.
 */
export const NOTIFICATION_TEXT: Record<NotificationType, string> = {
  like: "liked your story",
  comment: "commented on your story",
  story_reply: "replied to your story",
  comment_like: "liked your comment",
};

/**
 * Returns a relative time string (e.g. "5m ago", "just now") for the given date.
 */
export function timeAgo(date: string): string {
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
