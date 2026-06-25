"use client";

import { CommentForm } from "./CommentForm";

interface EditCommentFormProps {
  initialValue: string;
  onSave: (content: string) => void;
  onCancel: () => void;
}

export function EditCommentForm({
  initialValue,
  onSave,
  onCancel,
}: EditCommentFormProps) {
  return (
    <CommentForm
      initialValue={initialValue}
      submitLabel="Save"
      showCancel
      autoFocus
      onSubmit={onSave}
      onCancel={onCancel}
    />
  );
}
