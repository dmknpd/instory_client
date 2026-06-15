import type { Story } from "@/src/types/Story.type";
import { getMediaUrl } from "@/src/lib/story/utils";
import { ReactNode } from "react";
import { cn, formatDate } from "@/src/lib/utils";

interface RelatedStoryPreviewProps {
  story?: Story | null;
  isLoading: boolean;
  children?: ReactNode;
  className?: string;
}

export function RelatedStoryPreview({
  story,
  isLoading,
  children,
  className,
}: RelatedStoryPreviewProps) {
  if (isLoading)
    return (
      <div className="rounded-lg border bg-muted/40 p-3 mb-6">
        <div className="animate-pulse flex gap-3 items-center">
          <div className="size-12 rounded-md bg-muted-foreground/10 shrink-0" />

          <div className="flex-1 min-w-0 flex flex-col gap-2">
            <div className="w-56 h-4 bg-muted-foreground/10 "></div>
            <div className="w-38 h-3 bg-muted-foreground/10 "></div>
          </div>
        </div>
      </div>
    );

  if (!story) return;

  return (
    <div
      className={cn(
        "rounded-lg border bg-muted/40 p-3 flex items-center gap-3 min-h-18.5",
        className,
      )}
    >
      {story.pages[0].media && (
        <img
          src={getMediaUrl(story.pages[0].media) ?? ""}
          alt={story.pages[0].title}
          className="size-12 rounded-md object-cover shrink-0"
        />
      )}

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-foreground truncate">
          Replying to{" "}
          <span className="text-primary">
            {story.pages?.[0]?.title ?? "Untitled"}
          </span>
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">
          by {story.author?.username ?? "Unknown"} &middot;{" "}
          {formatDate(story.createdAt)}
        </p>
      </div>
      {children}
    </div>
  );
}
