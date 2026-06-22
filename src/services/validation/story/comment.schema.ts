import { z } from "zod";

export const commentSchema = z.object({
  content: z
    .string()
    .min(1, "Content is required")
    .max(255, "Content must be at most 255 characters"),
});

export type CommentFormData = z.infer<typeof commentSchema>;
