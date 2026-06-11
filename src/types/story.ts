export interface Page {
  id?: number;
  title: string;
  description?: string;
  order: number;
  mediaUrl?: string;
}

export interface Story {
  id: number;
  isDraft: boolean;
  createdAt: string;
  updatedAt: string;
  author: {
    id: number;
    name: string;
    email: string;
  };
  pages: Page[];
  parent?: Story | null;
  children?: Story[];
}
