"use client";

import { useState } from "react";
import { StoryMediaViewer } from "@/src/components/organisms/story/StoryMediaViewer";
import type { Page } from "@/src/types/Story.type";

interface StoryPageViewerProps {
  pages: Page[];
}

export function StoryPageViewer({ pages }: StoryPageViewerProps) {
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const totalPages = pages.length;

  const goToPage = (index: number) => {
    setCurrentPageIndex(Math.max(0, Math.min(index, totalPages - 1)));
  };

  return (
    <StoryMediaViewer
      pages={pages}
      currentPageIndex={currentPageIndex}
      onPageChange={goToPage}
    />
  );
}
