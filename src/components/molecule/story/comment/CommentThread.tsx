"use client";

import { useState } from "react";
import { CommentThreadItem } from "@/src/components/molecule/story/comment/CommentThreadItem";
import { InfiniteScrollSentinel } from "@/src/components/atom/InfiniteScrollSentinel";
import {
  useRepliesInfinite,
  useCreateComment,
  useUpdateComment,
  useDeleteComment,
} from "@/src/hooks/story/useComment";
import { useCommentLike } from "@/src/hooks/story/useCommentLike";
import { Loader } from "@/src/components/atom/Loader";
import type { Comment } from "@/src/types/Story.type";
import { ReplyCommentForm } from "./ReplyCommentForm";
import { Button } from "@/src/components/ui/button";

interface CommentThreadProps {
  comment: Comment;
  currentUserId: number;
  storyId: number;
  pageId: number;
}

export function CommentThread({
  comment,
  currentUserId,
  storyId,
  pageId,
}: CommentThreadProps) {
  const [showReplies, setShowReplies] = useState(false);
  const [showReplyForm, setShowReplyForm] = useState(false);

  const createReplyMutation = useCreateComment();
  const updateMutation = useUpdateComment();
  const deleteMutation = useDeleteComment();
  const likeMutation = useCommentLike();

  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useRepliesInfinite({
      storyId,
      pageId,
      commentId: comment.id,
      enabled: showReplies,
    });

  const replies = data?.pages.flatMap((page) => page.data) ?? [];
  const canLoadMore = hasNextPage && !isFetchingNextPage;

  const handleLike = (commentId: number) => {
    likeMutation.mutate({ storyId, pageId, commentId });
  };

  const handleUpdate = (commentId: number, content: string) => {
    updateMutation.mutate({
      storyId,
      pageId,
      commentId,
      content,
      parentId: comment.parentId,
    });
  };

  const handleDelete = (commentId: number) => {
    deleteMutation.mutate({
      storyId,
      pageId,
      commentId,
      parentId: comment.parentId,
    });
  };

  const handleReply = (content: string) => {
    createReplyMutation.mutate(
      { storyId, pageId, content, parentId: comment.id },
      {
        onSuccess: () => {
          setShowReplyForm(false);
          setShowReplies(true);
        },
      },
    );
  };

  return (
    <div>
      {/* The comment itself */}
      <CommentThreadItem
        comment={comment}
        currentUserId={currentUserId}
        onLike={handleLike}
        onUpdate={handleUpdate}
        onDelete={handleDelete}
        onReply={() => setShowReplyForm(!showReplyForm)}
      />

      {/* Inline reply form */}
      {showReplyForm && (
        <div className="mt-2 ml-5">
          <ReplyCommentForm
            isPending={createReplyMutation.isPending}
            onSubmit={handleReply}
            onCancel={() => setShowReplyForm(false)}
          />
        </div>
      )}

      {/* Show/hide replies toggle */}
      {comment.replyCount > 0 && (
        <Button
          variant="link"
          className="ml-5"
          onClick={() => setShowReplies(!showReplies)}
        >
          {showReplies
            ? "Hide replies"
            : `Show replies (${comment.replyCount})`}
        </Button>
      )}

      {/* Replies list */}
      {showReplies && (
        <div className="mt-2 space-y-2 border-l-2 border-muted ml-5 pl-4">
          {isLoading && (
            <div className="flex justify-center py-2">
              <Loader variant="inline" />
            </div>
          )}

          {!isLoading &&
            replies.map((reply) => (
              <CommentThread
                key={reply.id}
                comment={reply}
                currentUserId={currentUserId}
                storyId={storyId}
                pageId={pageId}
              />
            ))}

          {!isLoading && replies.length === 0 && (
            <p className="text-xs text-muted-foreground py-2">No replies yet</p>
          )}

          <InfiniteScrollSentinel
            onIntersect={fetchNextPage}
            isLoading={isFetchingNextPage}
            enabled={canLoadMore}
          />
        </div>
      )}
    </div>
  );
}
