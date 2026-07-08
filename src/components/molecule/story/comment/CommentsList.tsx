"use client";

import { MessageSquareTextIcon } from "lucide-react";
import { CommentsListItem } from "@/src/components/molecule/story/comment/CommentsListItem";
import { CreateCommentForm } from "@/src/components/molecule/story/comment/CreateCommentForm";
import { InfiniteScrollSentinel } from "@/src/components/atom/InfiniteScrollSentinel";
import {
  useCommentsInfinite,
  useCreateComment,
  useUpdateComment,
  useDeleteComment,
} from "@/src/hooks/story/useComment";
import { useMe } from "@/src/hooks/auth/useAuth";
import { Loader } from "../../../atom/Loader";
import { useCommentLike } from "@/src/hooks/story/useCommentLike";

interface CommentsListProps {
  storyId: number;
  pageId: number;
}

export function CommentsList({ storyId, pageId }: CommentsListProps) {
  const { user: currentUser } = useMe();
  const createMutation = useCreateComment();
  const updateMutation = useUpdateComment();
  const deleteMutation = useDeleteComment();
  const likeMutation = useCommentLike();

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

  const handleUpdate = (commentId: number, content: string) => {
    updateMutation.mutate({ storyId, pageId, commentId, content });
  };

  const handleDelete = (commentId: number) => {
    deleteMutation.mutate({ storyId, pageId, commentId });
  };

  const handleLike = (commentId: number) => {
    likeMutation.mutate({ storyId, pageId, commentId });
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
    <div>
      <h3 className="text-lg font-semibold mb-3">Comments ({total})</h3>

      {/* Comment list */}
      {comments.length > 0 && (
        <div className="space-y-3 mb-4">
          {comments.map((comment) => (
            <CommentsListItem
              key={comment.id}
              comment={comment}
              currentUserId={currentUser?.id}
              onLike={handleLike}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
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
