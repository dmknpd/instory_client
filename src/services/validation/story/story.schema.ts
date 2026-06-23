import { z } from "zod";
import { pageSchema, storyPageFormSchema } from "@/src/services/validation/story/page.schema";

// --- Shared form page entry (used by both create and edit) ---
export const storyFormPageSchema = storyPageFormSchema.extend({
  id: z.number().optional(),
});

// --- API-facing schema (clean, no files) ---
export const createStorySchema = z.object({
  pages: z
    .array(pageSchema)
    .min(1, "At least one page is required")
    .max(7, "Maximum 7 pages allowed"),
  isDraft: z.boolean(),
  parentId: z.number().int().optional(),
});

// --- Create mode: all pages must have media ---
export const createStoryFormSchema = z.object({
  pages: z
    .array(storyFormPageSchema)
    .min(1, "At least one page is required")
    .max(7, "Maximum 7 pages allowed")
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

// --- Edit mode: only new pages (no id) must have media ---
export const editStoryFormSchema = z.object({
  pages: z
    .array(storyFormPageSchema)
    .min(1, "At least one page is required")
    .max(7, "Maximum 7 pages allowed")
    .superRefine((pages, ctx) => {
      pages.forEach((page, index) => {
        if (!page.id && !page.media) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Media file is required for new pages",
            path: [index, "media"],
          });
        }
      });
    }),
  isDraft: z.boolean().optional(),
});

// --- Types ---
export type StoryFormPageData = z.infer<typeof storyFormPageSchema>;
export type CreateStoryFormData = z.infer<typeof createStorySchema>;
export type CreateStoryFormDataWithFiles = z.infer<typeof createStoryFormSchema>;
export type EditStoryFormData = z.infer<typeof editStoryFormSchema>;
