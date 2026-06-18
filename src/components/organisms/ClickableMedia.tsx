"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { ExpandIcon, FileImageIcon } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { MediaViewer } from "@/src/components/organisms/MediaViewer";

interface ClickableMediaProps {
  url?: string;
  srcSet?: string;
  file?: File;
  isVideo: boolean;
  alt?: string;
  className?: string;
}

/**
 * Renders media (image/video) inline in full size and opens a full-screen
 * MediaViewer on click.
 *
 * - `url` — for server-side media (already uploaded)
 * - `file` — for local file preview (pre-upload)
 */
export function ClickableMedia({
  url,
  srcSet,
  file,
  isVideo,
  alt,
  className,
}: ClickableMediaProps) {
  const [viewerOpen, setViewerOpen] = useState(false);
  const [startTime, setStartTime] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Resolve display URL from either source
  const [objectUrl, setObjectUrl] = useState<string | null>(null);

  useEffect(() => {
    if (file) {
      const newUrl = URL.createObjectURL(file);
      setObjectUrl(newUrl); // eslint-disable-line react-hooks/set-state-in-effect
      return () => URL.revokeObjectURL(newUrl);
    } else {
      setObjectUrl(null);
    }
  }, [file]);

  const displayUrl = url ?? objectUrl ?? "";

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

  // Empty / no media placeholder
  if (!displayUrl) {
    return (
      <div
        className={cn(
          "w-full min-h-[300px] flex items-center justify-center bg-black/20",
          className,
        )}
      >
        <FileImageIcon className="size-16 opacity-20" />
      </div>
    );
  }

  return (
    <>
      <div
        className={cn(
          "relative w-full flex items-center justify-center bg-black/40 min-h-[300px] max-h-[70vh] group overflow-hidden",
          className,
        )}
      >
        {isVideo ? (
          <>
            <video
              ref={videoRef}
              src={displayUrl}
              className="w-full h-full max-h-[70vh] object-contain"
              controls
              preload="metadata"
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
              src={displayUrl}
              srcSet={srcSet}
              alt={alt ?? file?.name ?? "Media"}
              className="w-full h-full max-h-[70vh] object-contain"
            />
          </button>
        )}
      </div>

      {/* Full-screen viewer */}
      {viewerOpen && (
        <MediaViewer
          url={displayUrl}
          isVideo={isVideo}
          alt={alt ?? file?.name ?? "Media"}
          startTime={startTime}
          onClose={handleClose}
        />
      )}
    </>
  );
}
