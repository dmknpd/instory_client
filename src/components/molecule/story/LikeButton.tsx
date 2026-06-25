"use client";

import { Heart } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { useLike } from "@/src/hooks/story/useLike";
import { cn } from "@/src/lib/utils";

interface LikeButtonProps {
  storyId: number;
  isLiked: boolean;
  likeCount: number;
  className?: string;
}

export function LikeButton({
  storyId,
  isLiked,
  likeCount,
  className,
}: LikeButtonProps) {
  const { mutate: toggleLike, isPending } = useLike(storyId);

  return (
    <Button
      variant="outline"
      size="sm"
      className={cn("gap-1.5", className)}
      onClick={() => toggleLike()}
      disabled={isPending}
      isLoading={isPending}
    >
      <span className={cn(isLiked ? "text-red-500" : "text-muted-foreground")}>
        {likeCount}
      </span>
      <Heart
        className={cn(
          "size-4 transition-colors",
          isLiked ? "fill-red-500 text-red-500" : "text-muted-foreground",
        )}
      />
    </Button>
  );
}
