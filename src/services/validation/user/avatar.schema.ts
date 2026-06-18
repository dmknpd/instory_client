import z from "zod";

export const AvatarSchema = z.object({
  avatar: z.file(),
});

export type AvatarFormData = z.infer<typeof AvatarSchema>;
