import { User } from "./User.type";

export type NotificationType = "like" | "comment" | "story_reply";

export interface NotificationStory {
  id: number;
}

export interface Notification {
  id: number;
  type: NotificationType;
  isRead: boolean;
  createdAt: string;
  actor: User;
  story: NotificationStory;
}

export interface NotificationWsPayload {
  type: NotificationType;
  actorId: number;
  storyId: number;
}
