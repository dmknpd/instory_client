import { Trash2Icon } from "lucide-react";
import { formatDate } from "@/src/lib/utils";
import type { Comment } from "@/src/types/Story.type";
import { Avatar } from "../user/Avatar";
import { Button } from "../../ui/button";

interface CommentsListItemProps {
  comment: Comment;
  currentUserId?: number;
  onDelete?: (commentId: number) => void;
}

export function CommentsListItem({
  comment,
  currentUserId,
  onDelete,
}: CommentsListItemProps) {
  const isOwn = currentUserId != null && currentUserId === comment.user.id;

  return (
    <div className="rounded-lg border bg-muted/40 p-3 flex gap-3 group">
      {/* Avatar */}
      <Avatar user={comment.user} size={14} />

      {/* Content */}
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="text-sm font-semibold">{comment.user.username}</span>
          <span className="text-xs text-muted-foreground">
            {formatDate(comment.createdAt)}
          </span>
        </div>
        <p className="text-sm mt-1 break-words">{comment.content}</p>
      </div>

      {/* Delete button — visible on hover for own comments */}
      {isOwn && onDelete && (
        <Button
          variant={"ghost"}
          onClick={() => onDelete(comment.id)}
          className="shrink-0 self-start p-1.5 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 opacity-0 group-hover:opacity-100 transition-opacity"
          title="Delete comment"
        >
          <Trash2Icon className="size-4" />
        </Button>
      )}
    </div>
  );
}
