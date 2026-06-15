"use client";

import { useState, useCallback, useEffect } from "react";
import { ExpandIcon } from "lucide-react";
import { cn } from "@/src/lib/utils";
import { MediaViewer } from "../organisms/MediaViewer";

interface MediaPreviewProps {
  file: File;
  className?: string;
}

export function MediaPreview({ file, className }: MediaPreviewProps) {
  const [viewerOpen, setViewerOpen] = useState(false);
  const isVideo = file.type.startsWith("video/");
  const [url, setUrl] = useState(() => URL.createObjectURL(file));

  const handleCloseViewer = useCallback(() => setViewerOpen(false), []);

  useEffect(() => {
    const objectUrl = URL.createObjectURL(file);
    setUrl(objectUrl); // eslint-disable-line react-hooks/set-state-in-effect
    return () => URL.revokeObjectURL(objectUrl);
  }, [file]);

  return (
    <>
      <div
        className={cn("relative group rounded-md overflow-hidden", className)}
      >
        {/* Thumbnail */}
        <button
          type="button"
          onClick={() => setViewerOpen(true)}
          className="block w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label="Preview media"
        >
          {isVideo ? (
            <div className="relative">
              <video
                src={url}
                className="w-full h-32 object-cover"
                muted
                preload="metadata"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                <span className="text-white text-3xl">▶</span>
              </div>
            </div>
          ) : (
            <img
              src={url}
              alt={file.name}
              className="w-full h-32 object-cover"
            />
          )}
        </button>

        {/* Actions overlay */}
        <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            onClick={() => setViewerOpen(true)}
            className="size-7 flex items-center justify-center rounded-full bg-background/80 hover:bg-background text-foreground shadow-sm transition-colors"
            aria-label="Expand preview"
          >
            <ExpandIcon className="size-3.5" />
          </button>
        </div>
      </div>

      {/* Full-size viewer */}
      {viewerOpen && (
        <MediaViewer
          file={file}
          url={url}
          isVideo={isVideo}
          onClose={handleCloseViewer}
        />
      )}
    </>
  );
}
