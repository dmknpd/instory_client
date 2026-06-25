"use client";

import { useState, useEffect } from "react";
import { FileImageIcon } from "lucide-react";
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

export function ClickableMedia({
  url,
  srcSet,
  file,
  isVideo,
  alt,
  className,
}: ClickableMediaProps) {
  const [viewerOpen, setViewerOpen] = useState(false);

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
          <video
            src={displayUrl}
            className="w-full h-full max-h-[70vh] object-contain"
            controls
            preload="metadata"
          />
        ) : (
          <button
            type="button"
            onClick={() => setViewerOpen(true)}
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

      {/* Full-screen image viewer */}
      {viewerOpen && !isVideo && (
        <MediaViewer
          url={displayUrl}
          alt={alt ?? file?.name ?? "Media"}
          onClose={() => setViewerOpen(false)}
        />
      )}
    </>
  );
}
