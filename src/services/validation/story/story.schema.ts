import { z } from "zod";
import { pageSchema, storyPageFormSchema } from "@/src/services/validation/story/page.schema";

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

export type CreateStoryFormData = z.infer<typeof createStorySchema>;
export type CreateStoryFormDataWithFiles = z.infer<
  typeof createStoryFormSchema
>;
