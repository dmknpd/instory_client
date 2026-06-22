import { formatDate } from "@/src/lib/utils";
import type { Comment } from "@/src/types/Story.type";

const CLOUDFRONT_URL =
  process.env.NEXT_PUBLIC_CLOUDFRONT_URL || "http://localhost:3000/uploads";

interface CommentsListItemProps {
  comment: Comment;
}

export function CommentsListItem({ comment }: CommentsListItemProps) {
  const avatarUrl = `${CLOUDFRONT_URL}/${comment.user.avatar}`;

  return (
    <div className="rounded-lg border bg-muted/40 p-3 flex gap-3">
      {/* Avatar */}
      <div className="shrink-0 size-9 rounded-full overflow-hidden bg-muted">
        {comment.user.avatar ? (
          <img
            src={avatarUrl}
            alt={`${comment.user.username}'s avatar`}
            className="size-full object-cover"
          />
        ) : (
          <div className="size-full flex items-center justify-center text-muted-foreground">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="size-5"
            >
              <path
                fillRule="evenodd"
                d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z"
                clipRule="evenodd"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="text-sm font-semibold">
            {comment.user.username}
          </span>
          <span className="text-xs text-muted-foreground">
            {formatDate(comment.createdAt)}
          </span>
        </div>
        <p className="text-sm mt-1 break-words">{comment.content}</p>
      </div>
    </div>
  );
}
