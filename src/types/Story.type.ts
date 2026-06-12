import { User } from "./Uers.type";

export interface Media {
  id: number;
  type: "image" | "video";
  path: string;
  thumbnail?: string;
  srcSet?: { [size: string]: string };
}

export interface Page {
  id: number;
  title: string;
  description?: string;
  order: number;
  media: Media;
}

export interface Story {
  id: number;
  isDraft: boolean;
  createdAt: string;
  updatedAt: string;
  author: User;
  pages: Page[];
  parent?: Story | null;
  children?: Story[];
}
