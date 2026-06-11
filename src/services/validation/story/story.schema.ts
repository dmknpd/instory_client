import { z } from "zod";

export const pageSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title must be at most 100 characters"),
  description: z
    .string()
    .max(2000, "Description must be at most 2000 characters")
    .optional(),
  order: z.number().int().positive("Order must be a positive number"),
});

export const createStorySchema = z.object({
  pages: z.array(pageSchema).min(1, "At least one page is required"),
  isDraft: z.boolean().optional().default(false),
  parentId: z.number().int().optional(),
});

export type CreateStoryFormData = z.infer<typeof createStorySchema>;
export type PageFormData = z.infer<typeof pageSchema>;
