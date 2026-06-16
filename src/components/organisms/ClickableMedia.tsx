"use client";

import { useRef, useState, useCallback } from "react";
import { ExpandIcon, FileImageIcon } from "lucide-react";
import { MediaViewer } from "./MediaViewer";

interface ClickableMediaProps {
  url: string;
  isVideo: boolean;
  alt?: string;
}

/**
 * Renders media (image/video) inline and opens a full-screen MediaViewer on click.
 * For videos, preserves playback position when expanding and restoring it on close.
 */
export function ClickableMedia({ url, isVideo, alt }: ClickableMediaProps) {
  const [viewerOpen, setViewerOpen] = useState(false);
  const [startTime, setStartTime] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleOpen = useCallback(() => {
    if (isVideo && videoRef.current) {
      videoRef.current.pause();
      setStartTime(videoRef.current.currentTime);
    }
    setViewerOpen(true);
  }, [isVideo]);

  const handleClose = useCallback((time?: number) => {
    if (time != null && videoRef.current) {
      videoRef.current.currentTime = time;
    }
    setViewerOpen(false);
  }, []);

  if (!url) {
    return (
      <div className="w-full min-h-[300px] flex items-center justify-center bg-black/20">
        <FileImageIcon className="size-16 opacity-20" />
      </div>
    );
  }

  return (
    <>
      <div className="relative w-full flex items-center justify-center bg-black/40 min-h-[300px] max-h-[70vh] group">
        {isVideo ? (
          <>
            <video
              ref={videoRef}
              src={url}
              className="w-full h-full max-h-[70vh] object-contain"
              controls
            />
            <button
              type="button"
              onClick={handleOpen}
              className="absolute top-3 right-3 size-8 flex items-center justify-center rounded-full bg-background/80 hover:bg-background text-foreground shadow-sm opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
              aria-label="Expand video"
            >
              <ExpandIcon className="size-4" />
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={handleOpen}
            className="w-full h-full flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Expand image"
          >
            <img
              src={url}
              alt={alt ?? "Media"}
              className="w-full h-full max-h-[70vh] object-contain"
            />
          </button>
        )}
      </div>

      {viewerOpen && (
        <MediaViewer
          url={url}
          isVideo={isVideo}
          alt={alt}
          startTime={startTime}
          onClose={handleClose}
        />
      )}
    </>
  );
}
