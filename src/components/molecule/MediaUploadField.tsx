"use client";

import type { ReactNode } from "react";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";
import { FileField } from "@/src/components/molecule/FileField";
import { ClickableMedia } from "@/src/components/organisms/ClickableMedia";

export interface MediaUploadFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: Path<T>;
  id: string;
  label: string | ReactNode;
  accept?: string;
  error?: string;
}

/**
 * File input with instant inline preview.
 * Wraps Controller + FileField + ClickableMedia for the common "upload → preview" pattern.
 */
export function MediaUploadField<T extends FieldValues>({
  control,
  name,
  id,
  label,
  accept = "image/*,video/*",
  error,
}: MediaUploadFieldProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <>
          <FileField
            id={id}
            label={label}
            accept={accept}
            error={error ?? fieldState.error?.message}
            onFileSelect={(file) => field.onChange(file)}
          />

          {field.value && (
            <ClickableMedia
              file={field.value as File}
              isVideo={(field.value as File).type.startsWith("video/")}
            />
          )}
        </>
      )}
    />
  );
}
