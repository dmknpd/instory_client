"use client";

import { useState } from "react";
import { StoryMediaViewer } from "@/src/components/organisms/story/StoryMediaViewer";
import { CommentsSection } from "@/src/components/molecule/story/comment/CommentsSection";
import type { Story } from "@/src/types/Story.type";

interface StoryPageViewerProps {
  story: Story;
}

export function StoryPageViewer({ story }: StoryPageViewerProps) {
  const pages = story.pages ?? [];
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
      {currentPage && !story.isDraft && (
        <CommentsSection storyId={story.id} pageId={currentPage.id} />
      )}
    </div>
  );
}
