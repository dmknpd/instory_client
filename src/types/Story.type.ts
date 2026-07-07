import { User } from "@/src/types/User.type";

export interface Media {
  id: number;
  type: "image" | "video";
  path: string;
  thumbnail: string;
  srcSet?: string;
}

export interface Comment {
  id: number;
  content: string;
  createdAt: string;
  updatedAt: string;
  user: User;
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
