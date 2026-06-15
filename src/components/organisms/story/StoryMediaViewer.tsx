"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../ui/card";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  ExpandIcon,
  FileImageIcon,
} from "lucide-react";
import { useRef, useState } from "react";
import type { Page } from "@/src/types/Story.type";
import { getMediaUrl } from "@/src/lib/story/utils";
import { MediaViewer } from "../MediaViewer";

interface StoryMediaViewerProps {
  pages: Page[];
  currentPageIndex: number;
  onPageChange: (index: number) => void;
}

export function StoryMediaViewer({
  pages,
  currentPageIndex,
  onPageChange,
}: StoryMediaViewerProps) {
  const [expandedViewer, setExpandedViewer] = useState<{
    page: Page;
    startTime: number;
  } | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const totalPages = pages.length;
  const currentPage = pages[currentPageIndex];
  const mediaUrl = getMediaUrl(currentPage?.media);
  const isVideo = currentPage?.media?.type === "video";

  if (totalPages === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-16 text-muted-foreground">
          <FileImageIcon className="size-12 mb-4 opacity-40" />
          <p>This story has no pages yet.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <>
      <Card className="overflow-hidden pt-0">
        <CardContent className="p-0 relative">
          {/* Media */}
          {mediaUrl ? (
            <div className="relative w-full flex items-center justify-center bg-black/40 min-h-[300px] max-h-[70vh] group">
              {isVideo ? (
                <>
                  <video
                    ref={videoRef}
                    src={mediaUrl}
                    className="w-full h-full max-h-[70vh] object-contain"
                    controls
                  />
                  {/* Expand button for videos — appears on hover */}
                  <button
                    type="button"
                    onClick={() => {
                      videoRef.current?.pause();
                      setExpandedViewer({
                        page: currentPage,
                        startTime: videoRef.current?.currentTime ?? 0,
                      });
                    }}
                    className="absolute top-3 right-3 size-8 flex items-center justify-center rounded-full bg-background/80 hover:bg-background text-foreground shadow-sm opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    aria-label="Expand video"
                  >
                    <ExpandIcon className="size-4" />
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    setExpandedViewer({ page: currentPage, startTime: 0 })
                  }
                  className="w-full h-full flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label="Expand image"
                >
                  <img
                    src={mediaUrl}
                    alt={currentPage.title ?? "Story page"}
                    className="w-full h-full max-h-[70vh] object-contain"
                  />
                </button>
              )}
            </div>
          ) : (
            <div className="w-full min-h-[300px] flex items-center justify-center bg-black/20">
              <FileImageIcon className="size-16 opacity-20" />
            </div>
          )}

          {/* Page navigation arrows */}
          {totalPages > 1 && (
            <>
              {currentPageIndex > 0 && (
                <button
                  type="button"
                  onClick={() => onPageChange(currentPageIndex - 1)}
                  className="absolute left-3 top-1/2 -translate-y-1/2 size-10 flex items-center justify-center rounded-full bg-background/80 hover:bg-background text-foreground shadow-md transition-all cursor-pointer"
                  aria-label="Previous page"
                >
                  <ChevronLeftIcon className="size-5" />
                </button>
              )}
              {currentPageIndex < totalPages - 1 && (
                <button
                  type="button"
                  onClick={() => onPageChange(currentPageIndex + 1)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 size-10 flex items-center justify-center rounded-full bg-background/80 hover:bg-background text-foreground shadow-md transition-all cursor-pointer"
                  aria-label="Next page"
                >
                  <ChevronRightIcon className="size-5" />
                </button>
              )}
            </>
          )}

          {/* Page indicator */}
          {totalPages > 1 && (
            <div className="absolute top-3 right-3 text-xs font-medium bg-background/80 px-2.5 py-1 rounded-full backdrop-blur-sm">
              {currentPageIndex + 1} / {totalPages}
            </div>
          )}
        </CardContent>

        {/* Page caption */}
        <CardHeader>
          <CardTitle>{currentPage.title}</CardTitle>
          {currentPage.description && (
            <CardDescription>{currentPage.description}</CardDescription>
          )}
        </CardHeader>

        {/* Page dots */}
        {totalPages > 1 && (
          <div className="flex justify-center gap-1.5 pb-4">
            {pages.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => onPageChange(idx)}
                className={`size-2 rounded-full transition-all cursor-pointer ${
                  idx === currentPageIndex
                    ? "bg-primary scale-125"
                    : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Go to page ${idx + 1}`}
              />
            ))}
          </div>
        )}
      </Card>

      {/* Full-screen viewer */}
      {expandedViewer && (
        <MediaViewer
          url={getMediaUrl(expandedViewer.page.media)!}
          isVideo={expandedViewer.page.media.type === "video"}
          alt={expandedViewer.page.title ?? "Story page"}
          startTime={expandedViewer.startTime}
          onClose={(time) => {
            if (time != null && videoRef.current) {
              videoRef.current.currentTime = time;
            }
            setExpandedViewer(null);
          }}
        />
      )}
    </>
  );
}
