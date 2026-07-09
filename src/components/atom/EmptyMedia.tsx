"use client";

import { FileImageIcon } from "lucide-react";
import { cn } from "@/src/lib/utils";

interface EmptyMediaProps {
  message?: string;
  className?: string;
}

export function EmptyMedia({
  message = "No media",
  className,
}: EmptyMediaProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center py-24 text-muted-foreground bg-muted/30",
        className,
      )}
    >
      <FileImageIcon className="size-16 mb-4 opacity-30" />
      <p className="text-sm">{message}</p>
    </div>
  );
}
