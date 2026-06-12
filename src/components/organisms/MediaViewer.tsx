"use client";

import { useEffect, useCallback } from "react";
import { XIcon } from "lucide-react";

interface MediaViewerProps {
  file: File;
  url: string;
  onClose: () => void;
}

export function MediaViewer({ file, url, onClose }: MediaViewerProps) {
  const isVideo = file.type.startsWith("video/");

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
      aria-label="Media preview"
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

      {/* Media */}
      <div className="max-w-full max-h-full flex items-center justify-center">
        {isVideo ? (
          <video
            src={url}
            className="max-w-full max-h-[90vh] rounded-lg"
            controls
            autoPlay
          />
        ) : (
          <img
            src={url}
            alt={file.name}
            className="max-w-full max-h-[90vh] rounded-lg object-contain"
          />
        )}
      </div>
    </div>
  );
}
