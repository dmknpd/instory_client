"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import { useStory } from "@/src/hooks/useStory";
import { Loader } from "../../atom/Loader";
import { ErrorMessage } from "../../atom/ErrorMessage";
import { NavLink } from "../../atom/Link";
import { Button } from "../../ui/button";
import { StoryMediaViewer } from "../../organisms/story/StoryMediaViewer";
import { formatDate } from "@/src/lib/utils";
import { RelatedStoryPreview } from "../../molecule/story/RelatedStoryPreview";

export function StoryPage() {
  const params = useParams<{ id: string }>();
  const id = Number(params.id);
  const { data, isLoading, error } = useStory(id);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return <ErrorMessage />;
  }

  const story = data?.data;

  if (!story) {
    return (
      <div className="flex justify-center items-center min-h-[40vh]">
        <p className="text-gray-500 text-lg">Story not found</p>
      </div>
    );
  }

  const pages = story.pages ?? [];
  const totalPages = pages.length;

  const goToPage = (index: number) => {
    setCurrentPageIndex(Math.max(0, Math.min(index, totalPages - 1)));
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 flex-wrap">
            {/* Main Title */}
            <h1 className="text-3xl font-bold">{pages[0].title}</h1>
            {story.isDraft && (
              <span className="text-xs font-medium bg-yellow-500/20 text-yellow-400 px-2.5 py-0.5 rounded-full border border-yellow-500/30">
                Draft
              </span>
            )}
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            by {story.author.username} &middot; {formatDate(story.createdAt)}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Button asChild variant="outline" size="sm">
            <NavLink
              href={`/stories/create?parentId=${story.id}`}
              className="hover:no-underline"
            >
              Create Reply
            </NavLink>
          </Button>
          <Button asChild variant="outline" size="sm">
            <NavLink href="/" className="hover:no-underline">
              Back to Stories
            </NavLink>
          </Button>
        </div>
      </div>

      {/* Parent story link */}
      {story.parent && (
        <div className="text-sm text-muted-foreground bg-muted/50 rounded-lg px-4 py-3">
          Response to{" "}
          <NavLink
            href={`/stories/${story.parent.id}`}
            className="font-medium text-foreground hover:text-primary"
          >
            {story.parent.pages?.[0]?.title ?? "Untitled story"}
          </NavLink>
          <span className="mx-1.5">&middot;</span>
          by {story.parent.author?.username ?? "Unknown"}
        </div>
      )}

      {/* Page media viewer */}
      <StoryMediaViewer
        pages={pages}
        currentPageIndex={currentPageIndex}
        onPageChange={goToPage}
      />

      {/* Children / Replies */}
      {story.children && story.children.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold">
            Replies ({story.children.length})
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {story.children.map((child) => (
              <li key={child.id}>
                <NavLink
                  key={child.id}
                  href={`/stories/${child.id}`}
                  className="hover:no-underline"
                >
                  <RelatedStoryPreview
                    story={child}
                    isLoading={isLoading}
                    className="hover:border-primary/20 px-6"
                  />
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Story info footer */}
      <div className="text-xs text-muted-foreground text-center pt-2 pb-4">
        {totalPages > 0 && (
          <span>
            {totalPages} page{totalPages !== 1 ? "s" : ""}
          </span>
        )}
        <span className="mx-2">&middot;</span>
        <span>Updated {formatDate(story.updatedAt)}</span>
      </div>
    </div>
  );
}
