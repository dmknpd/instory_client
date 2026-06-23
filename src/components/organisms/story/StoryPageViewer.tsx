"use client";

import { useState } from "react";
import { StoryMediaViewer } from "@/src/components/organisms/story/StoryMediaViewer";
import { CommentsList } from "@/src/components/molecule/story/comment/CommentsList";
import type { Page } from "@/src/types/Story.type";

interface StoryPageViewerProps {
  storyId: number;
  pages: Page[];
}

export function StoryPageViewer({ storyId, pages }: StoryPageViewerProps) {
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const totalPages = pages.length;
  const currentPage = pages[currentPageIndex];

  const goToPage = (index: number) => {
    setCurrentPageIndex(Math.max(0, Math.min(index, totalPages - 1)));
  };

  return (
    <div className="space-y-4">
      <StoryMediaViewer
        pages={pages}
        currentPageIndex={currentPageIndex}
        onPageChange={goToPage}
      />
      {currentPage && (
        <CommentsList storyId={storyId} pageId={currentPage.id} />
      )}
    </div>
  );
}
