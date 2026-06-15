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

// --- API-facing schema (clean, no files) ---
export const createStorySchema = z.object({
  pages: z
    .array(pageSchema)
    .min(1, "At least one page is required")
    .max(7, `Maximum 7 pages allowed`),
  isDraft: z.boolean(),
  parentId: z.number().int().optional(),
});

// --- Form-facing schema (with file validation) ---
export const storyPageFormSchema = pageSchema.extend({
  media: z.file().nullable(),
});

export const createStoryFormSchema = z.object({
  pages: z
    .array(storyPageFormSchema)
    .min(1, "At least one page is required")
    .max(5, "Maximum 5 pages allowed")
    .superRefine((pages, ctx) => {
      pages.forEach((page, index) => {
        if (!page.media) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Media file is required",
            path: [index, "media"],
          });
        }
      });
    }),
  isDraft: z.boolean(),
  parentId: z.number().int().optional(),
});

export type PageFormData = z.infer<typeof pageSchema>;
export type CreateStoryFormData = z.infer<typeof createStorySchema>;
export type StoryPageFormData = z.infer<typeof storyPageFormSchema>;
export type CreateStoryFormDataWithFiles = z.infer<
  typeof createStoryFormSchema
>;
