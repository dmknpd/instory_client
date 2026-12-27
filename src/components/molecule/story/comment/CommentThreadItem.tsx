import { useState } from "react";
import { PencilIcon, Trash2Icon } from "lucide-react";
import { formatDate } from "@/src/lib/utils";
import type { Comment } from "@/src/types/Story.type";
import { Avatar } from "../../user/Avatar";
import { Button } from "../../../ui/button";
import { LikeButton } from "../LikeButton";
import { EditCommentForm } from "./EditCommentForm";

interface CommentThreadItemProps {
  comment: Comment;
  currentUserId: number;
  onLike: (commentId: number) => void;
  onReply: () => void;
  onUpdate?: (commentId: number, content: string) => void;
  onDelete?: (commentId: number) => void;
}

export function CommentThreadItem({
  comment,
  currentUserId,
  onLike,
  onUpdate,
  onDelete,
  onReply,
}: CommentThreadItemProps) {
  const isOwn = currentUserId != null && currentUserId === comment.user.id;
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = (content: string) => {
    onUpdate?.(comment.id, content);
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
  };

  return (
    <div className="rounded-lg border bg-muted/40 p-3 flex gap-3 group">
      {/* Avatar */}
      <Avatar user={comment.user} size={48} />

      {/* Content / Edit mode */}
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="text-sm font-semibold">{comment.user.username}</span>
          <span className="text-xs text-muted-foreground">
            {formatDate(comment.createdAt, true)}
          </span>
        </div>

        {isEditing ? (
          <EditCommentForm
            initialValue={comment.content}
            onSave={handleSave}
            onCancel={handleCancelEdit}
          />
        ) : (
          <div>
            <p className="text-sm mt-1 break-words">{comment.content}</p>
            <div className="flex items-center gap-2 mt-3">
              <LikeButton
                isLiked={comment.isLiked}
                likeCount={comment.likeCount}
                onToggle={() => onLike(comment.id)}
                className="h-7 text-xs"
              />

              <Button
                variant="secondary"
                size="sm"
                onClick={onReply}
                className="h-7 text-xs text-muted-foreground hover:text-foreground"
              >
                Reply
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Action buttons — visible on hover for own comments */}
      {isOwn && !isEditing && (
        <div className="shrink-0 flex flex-col sm:flex-row items-center sm:items-start gap-0.5 transition-opacity pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-focus-within:opacity-100">
          {onUpdate && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsEditing(true)}
              className="size-7 text-muted-foreground hover:text-foreground"
              title="Edit comment"
            >
              <PencilIcon className="size-3.5" />
            </Button>
          )}
          {onDelete && (
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(comment.id)}
              className="size-7 text-muted-foreground hover:text-destructive"
              title="Delete comment"
            >
              <Trash2Icon className="size-3.5" />
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
