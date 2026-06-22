"use client";

import { MessageSquareTextIcon } from "lucide-react";
import { CommentsListItem } from "@/src/components/molecule/story/CommentsListItem";
import { InfiniteScrollSentinel } from "@/src/components/atom/InfiniteScrollSentinel";
import { useCommentsInfinite, useDeleteComment } from "@/src/hooks/story/useComment";
import { useMe } from "@/src/hooks/auth/useAuth";
import { Loader } from "../../atom/Loader";

interface CommentsListProps {
  storyId: number;
  pageId: number;
}

export function CommentsList({ storyId, pageId }: CommentsListProps) {
  const { user: currentUser } = useMe();
  const deleteMutation = useDeleteComment();

  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useCommentsInfinite({ storyId, pageId });

  const comments = data?.pages.flatMap((page) => page.data) ?? [];
  const total = data?.pages[0]?.pagination.total ?? 0;
  const canLoadMore = hasNextPage && !isFetchingNextPage;

  const handleDelete = (commentId: number) => {
    deleteMutation.mutate({ storyId, pageId, commentId });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <Loader variant="inline" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
        <MessageSquareTextIcon className="size-8 mb-2 opacity-40" />
        <p className="text-sm">Failed to load comments</p>
      </div>
    );
  }

  if (comments.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
        <MessageSquareTextIcon className="size-8 mb-2 opacity-40" />
        <p className="text-sm">No comments yet</p>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-lg font-semibold mb-3">Comments ({total})</h3>
      <div className="space-y-3">
        {comments.map((comment) => (
          <CommentsListItem
            key={comment.id}
            comment={comment}
            currentUserId={currentUser?.id}
            onDelete={handleDelete}
          />
        ))}
      </div>

      <InfiniteScrollSentinel
        onIntersect={fetchNextPage}
        isLoading={isFetchingNextPage}
        enabled={canLoadMore}
      />
    </div>
  );
}
