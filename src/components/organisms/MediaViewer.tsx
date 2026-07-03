"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";
import { XIcon } from "lucide-react";

interface MediaViewerProps {
  url: string;
  onClose: () => void;
  alt?: string;
}

export function MediaViewer({ url, onClose, alt }: MediaViewerProps) {
  // Close on Esc
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose],
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={alt ?? "Media preview"}
    >
      {/* Close button */}
      <button
        type="button"
        onClick={onClose}
        className="absolute top-4 right-4 size-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-10"
        aria-label="Close preview"
      >
        <XIcon className="size-6" />
      </button>

      {/* Image */}
      <div
        className="max-w-full max-h-[90vh] flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={url}
          alt={alt ?? "Media"}
          width={0}
          height={0}
          sizes="100vw"
          className="w-auto h-auto max-h-[90vh] max-w-full object-contain rounded-lg"
          unoptimized
        />
      </div>
    </div>
  );
}
