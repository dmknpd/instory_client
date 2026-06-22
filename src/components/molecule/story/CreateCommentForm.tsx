"use client";

import { CommentForm } from "./CommentForm";

interface CreateCommentFormProps {
  isPending: boolean;
  onSubmit: (content: string) => void;
}

export function CreateCommentForm({
  isPending,
  onSubmit,
}: CreateCommentFormProps) {
  return (
    <CommentForm
      submitLabel="Send"
      isPending={isPending}
      onSubmit={onSubmit}
    />
  );
}
