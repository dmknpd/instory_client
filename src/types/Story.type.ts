import { User } from "@/src/types/User.type";

export type MediaType = "image" | "video" | "gif";

export interface Media {
  id: number;
  type: MediaType;
  path: string;
  thumbnail: string;
  srcSet?: string;
}

export interface Comment {
  id: number;
  content: string;
  likeCount: number;
  replyCount: number;
  isLiked: boolean;
  createdAt: string;
  updatedAt: string;
  user: User;
  parentId?: number | null;
  page?: {
    id: number;
    story: { id: number };
  };
}

export interface Page {
  id: number;
  title: string;
  description?: string;
  order: number;
  media?: Media;
}

export interface Story {
  id: number;
  isDraft: boolean;
  likeCount: number;
  isLiked?: boolean;
  createdAt: string;
  updatedAt: string;
  author: User;
  pages: Page[];
  parent?: Story | null;
  children?: Story[];
}
