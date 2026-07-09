"use client";

import { CommentForm } from "./CommentForm";

interface ReplyCommentFormProps {
  isPending: boolean;
  onSubmit: (content: string) => void;
  onCancel: () => void;
}

export function ReplyCommentForm({
  isPending,
  onSubmit,
  onCancel,
}: ReplyCommentFormProps) {
  return (
    <CommentForm
      submitLabel="Reply"
      placeholder="Write a reply..."
      isPending={isPending}
      showCancel
      onSubmit={onSubmit}
      onCancel={onCancel}
    />
  );
}
