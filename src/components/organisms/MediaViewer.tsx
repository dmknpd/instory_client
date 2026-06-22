"use client";

import { useEffect, useCallback, useRef } from "react";
import { XIcon } from "lucide-react";

interface MediaViewerProps {
  url: string;
  srcSet?: string;
  onClose: (currentTime?: number) => void;
  isVideo: boolean;
  alt?: string;
  startTime?: number;
}

export function MediaViewer({
  url,
  srcSet,
  onClose,
  isVideo,
  alt,
  startTime,
}: MediaViewerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleClose = useCallback(() => {
    const currentTime = videoRef.current?.currentTime;
    onClose(currentTime);
  }, [onClose]);

  // Close on Esc
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    },
    [handleClose],
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [handleKeyDown]);

  const handleVideoMetadata = useCallback(() => {
    if (startTime != null && videoRef.current) {
      videoRef.current.currentTime = startTime;
    }
  }, [startTime]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label={alt ?? "Media preview"}
    >
      {/* Close button */}
      <button
        type="button"
        onClick={handleClose}
        className="absolute top-4 right-4 size-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-10"
        aria-label="Close preview"
      >
        <XIcon className="size-6" />
      </button>

      {/* Media */}
      <div className="max-w-full max-h-full flex items-center justify-center">
        {isVideo ? (
          <video
            ref={videoRef}
            src={url}
            className="max-w-full max-h-[90vh] rounded-lg"
            controls
            autoPlay
            onLoadedMetadata={handleVideoMetadata}
          />
        ) : (
          <img
            src={url}
            srcSet={srcSet}
            alt={alt ?? "Media"}
            className="max-w-full max-h-[90vh] rounded-lg object-contain"
          />
        )}
      </div>
    </div>
  );
}
