"use client";

import { MessageSquareTextIcon } from "lucide-react";
import { CommentThread } from "@/src/components/molecule/story/comment/CommentThread";
import { CreateCommentForm } from "@/src/components/molecule/story/comment/CreateCommentForm";
import { InfiniteScrollSentinel } from "@/src/components/atom/InfiniteScrollSentinel";
import {
  useCommentsInfinite,
  useCreateComment,
} from "@/src/hooks/story/useComment";
import { useMe } from "@/src/hooks/auth/useAuth";
import { Loader } from "@/src/components/atom/Loader";

interface CommentsSectionProps {
  storyId: number;
  pageId: number;
}

export function CommentsSection({ storyId, pageId }: CommentsSectionProps) {
  const { user: currentUser } = useMe();
  const createMutation = useCreateComment();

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

  const handleCreate = (content: string) => {
    createMutation.mutate({ storyId, pageId, content });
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

  return (
    <div className="overflow-x-auto">
      <h3 className="text-lg font-semibold mb-3">Comments ({total})</h3>

      {/* Comment list */}
      {comments.length > 0 && (
        <div className="space-y-3">
          {comments.map((comment) => (
            <CommentThread
              key={comment.id}
              comment={comment}
              currentUserId={currentUser!.id}
              storyId={storyId}
              pageId={pageId}
            />
          ))}
        </div>
      )}

      {comments.length === 0 && (
        <div className="flex flex-col items-center justify-center py-8 text-muted-foreground mb-4">
          <MessageSquareTextIcon className="size-8 mb-2 opacity-40" />
          <p className="text-sm">No comments yet</p>
        </div>
      )}

      <InfiniteScrollSentinel
        onIntersect={fetchNextPage}
        isLoading={isFetchingNextPage}
        enabled={canLoadMore}
      />

      {/* Create comment form */}
      <div className="mt-4">
        <CreateCommentForm
          isPending={createMutation.isPending}
          onSubmit={handleCreate}
        />
      </div>
    </div>
  );
}
