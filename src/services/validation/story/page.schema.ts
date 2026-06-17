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

export const storyPageFormSchema = pageSchema.extend({
  media: z.file().nullable(),
});

export const createStoryPageFormSchema = storyPageFormSchema.superRefine(
  (data, ctx) => {
    if (!data.media) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Media file is required",
        path: ["media"],
      });
    }
  },
);

export const updatePageSchema = pageSchema.partial();
export const updateStoryPageFormSchema = storyPageFormSchema.partial();

export type PageFormData = z.infer<typeof pageSchema>;
export type StoryPageFormData = z.infer<typeof storyPageFormSchema>;
export type UpdatePageFormData = z.infer<typeof updatePageSchema>;
export type UpdateStoryPageFormData = z.infer<typeof updateStoryPageFormSchema>;
export type CreateStoryPageFormData = z.infer<typeof createStoryPageFormSchema>;
