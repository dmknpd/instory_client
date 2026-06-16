"use client";

import type { ReactNode } from "react";
import { Field, FieldError, FieldLabel } from "@/src/components/ui/field";
import { Input } from "@/src/components/ui/input";

export interface FileFieldProps {
  /** Unique id for the input element */
  id: string;
  /** Label text displayed above the input */
  label: string | ReactNode;
  /** Accept attribute for the file input (e.g. "image/*,video/*") */
  accept?: string;
  /** Error message to display (presence implies invalid state) */
  error?: string;
  /** Called when a file is selected (or deselected) */
  onFileSelect: (file: File | null) => void;
}

/**
 * File input field with label and error display.
 * Preview is rendered separately by the parent via ClickableMedia.
 */
export function FileField({
  id,
  label,
  accept = "image/*,video/*",
  error,
  onFileSelect,
}: FileFieldProps) {
  const invalid = !!error;

  return (
    <Field data-invalid={invalid}>
      <FieldLabel htmlFor={id}>{label}</FieldLabel>
      <Input
        id={id}
        type="file"
        accept={accept}
        aria-invalid={invalid}
        onChange={(e) => {
          const file = e.target.files?.[0] || null;
          onFileSelect(file);
        }}
      />
      {error && <FieldError errors={[{ message: error }]} />}
    </Field>
  );
}
