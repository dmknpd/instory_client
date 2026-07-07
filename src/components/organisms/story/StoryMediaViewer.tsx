"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { ChevronLeftIcon, ChevronRightIcon, FileImageIcon } from "lucide-react";
import { EmptyMedia } from "@/src/components/atom/EmptyMedia";
import type { Page } from "@/src/types/Story.type";
import { buildPublicUrl, buildSrcSet } from "@/src/lib/story/utils";
import { ClickableMedia } from "@/src/components/organisms/ClickableMedia";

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
  const totalPages = pages.length;
  const currentPage = pages[currentPageIndex];
  const mediaUrl = buildPublicUrl(currentPage?.media?.path);
  const srcSet = buildSrcSet(currentPage?.media?.srcSet);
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
            <ClickableMedia
              url={mediaUrl}
              srcSet={srcSet}
              isVideo={isVideo}
              alt={currentPage.title ?? "Story page"}
            />
          ) : (
            <EmptyMedia />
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
    </>
  );
}
