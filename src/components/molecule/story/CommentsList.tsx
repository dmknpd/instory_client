import { MessageSquareTextIcon } from "lucide-react";
import { CommentsListItem } from "@/src/components/molecule/story/CommentsListItem";
import type { Comment } from "@/src/types/Story.type";

interface CommentsListProps {
  comments?: Comment[];
}

export function CommentsList({ comments }: CommentsListProps) {
  const count = comments?.length ?? 0;

  if (count === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
        <MessageSquareTextIcon className="size-8 mb-2 opacity-40" />
        <p className="text-sm">No comments yet</p>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-lg font-semibold mb-3">
        Comments ({count})
      </h3>
      <div className="space-y-3">
        {comments!.map((comment) => (
          <CommentsListItem key={comment.id} comment={comment} />
        ))}
      </div>
    </div>
  );
}
