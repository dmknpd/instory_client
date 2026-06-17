"use client";

import type { ReactNode } from "react";
import { FileField } from "@/src/components/molecule/FileField";
import { ClickableMedia } from "@/src/components/organisms/ClickableMedia";

export interface MediaUploadFieldProps {
  id: string;
  label: string | ReactNode;
  accept?: string;
  error?: string;
  selectedFile: File | null;
  onFileSelect: (file: File | null) => void;
}

/**
 * File input with instant inline preview.
 * Composes FileField + ClickableMedia for the common "upload → preview" pattern.
 */
export function MediaUploadField({
  id,
  label,
  accept = "image/*,video/*",
  error,
  selectedFile,
  onFileSelect,
}: MediaUploadFieldProps) {
  return (
    <>
      <FileField
        id={id}
        label={label}
        accept={accept}
        error={error}
        onFileSelect={onFileSelect}
      />

      {selectedFile && (
        <ClickableMedia
          file={selectedFile}
          isVideo={selectedFile.type.startsWith("video/")}
        />
      )}
    </>
  );
}
