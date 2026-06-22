"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckIcon, XIcon } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { FormTextarea } from "@/src/components/molecule/FormTextarea";
import {
  commentSchema,
  type CommentFormData,
} from "@/src/services/validation/story/comment.schema";

interface CommentFormProps {
  initialValue?: string;
  placeholder?: string;
  submitLabel: string;
  showCancel?: boolean;
  isPending?: boolean;
  autoFocus?: boolean;
  onSubmit: (content: string) => void;
  onCancel?: () => void;
}

export function CommentForm({
  initialValue = "",
  placeholder = "Write a comment...",
  submitLabel,
  showCancel = false,
  isPending = false,
  autoFocus = false,
  onSubmit,
  onCancel,
}: CommentFormProps) {
  const form = useForm<CommentFormData>({
    resolver: zodResolver(commentSchema),
    defaultValues: { content: initialValue },
  });

  // Sync initialValue when editing a different comment
  useEffect(() => {
    form.reset({ content: initialValue });
  }, [initialValue, form]);

  const handleSubmit = (data: CommentFormData) => {
    onSubmit(data.content);
    form.reset({ content: "" });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      form.handleSubmit(handleSubmit)();
    } else if (e.key === "Escape" && onCancel) {
      onCancel();
    }
  };

  return (
    <div className="mt-2 space-y-2">
      <FormTextarea
        control={form.control}
        name="content"
        placeholder={placeholder}
        rows={2}
        className="gap-1"
        autoFocus={autoFocus || initialValue !== ""}
        onKeyDown={handleKeyDown}
      />
      <div className="flex items-center justify-end gap-2">
        <Button
          size="sm"
          variant="default"
          onClick={form.handleSubmit(handleSubmit)}
          disabled={isPending || !form.formState.isValid}
          isLoading={isPending}
          className="h-7 px-2.5 text-xs"
        >
          <CheckIcon className="size-3.5 mr-1" />
          {submitLabel}
        </Button>
        {showCancel && onCancel && (
          <Button
            size="sm"
            variant="secondary"
            onClick={onCancel}
            className="h-7 px-2.5 text-xs"
          >
            <XIcon className="size-3.5 mr-1" />
            Cancel
          </Button>
        )}
      </div>
    </div>
  );
}
