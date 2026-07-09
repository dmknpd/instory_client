"use client";

import { Heart } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { cn } from "@/src/lib/utils";

interface LikeButtonProps {
  isLiked: boolean;
  likeCount: number;
  onToggle: () => void;
  isPending?: boolean;
  className?: string;
}

export function LikeButton({
  isLiked,
  likeCount,
  onToggle,
  isPending = false,
  className,
}: LikeButtonProps) {
  return (
    <Button
      variant="outline"
      size="sm"
      className={cn("gap-1.5", className)}
      onClick={onToggle}
      disabled={isPending}
      isLoading={isPending}
    >
      {likeCount > 0 && (
        <span
          className={cn(isLiked ? "text-red-500" : "text-muted-foreground")}
        >
          {likeCount}
        </span>
      )}
      <Heart
        className={cn(
          "size-4 transition-colors",
          isLiked ? "fill-red-500 text-red-500" : "text-muted-foreground",
        )}
      />
    </Button>
  );
}
