"use client";

import { useParams } from "next/navigation";
import { AxiosError } from "axios";
import { useStory } from "@/src/hooks/story/useStory";
import { Loader } from "@/src/components/atom/Loader";
import { ErrorMessage } from "@/src/components/atom/ErrorMessage";
import { NavLink } from "@/src/components/atom/NavLink";
import { StoryPageViewer } from "@/src/components/organisms/story/StoryPageViewer";
import { formatDate } from "@/src/lib/utils";
import { ParentStoryLink } from "@/src/components/molecule/story/ParentStoryLink";
import { LikeButton } from "@/src/components/molecule/story/LikeButton";
import { DeleteStoryModal } from "@/src/components/molecule/story/DeleteStoryModal";
import { PublishStoryModal } from "@/src/components/molecule/story/PublishStoryModal";
import { RepliesStoryList } from "@/src/components/molecule/story/RepliesStoryList";
import { useAuthor } from "@/src/hooks/story/useAuthor";
import { useLike } from "@/src/hooks/story/useLike";

export function StoryPage() {
  const params = useParams<{ id: string }>();
  const id = Number(params.id);
  const { isAuthor } = useAuthor(id);
  const { data, isLoading, error } = useStory(id);
  const { mutate: toggleStoryLike, isPending: isStoryLikePending } = useLike(id);

  if (isLoading) {
    return <Loader />;
  }

  const story = data?.data;

  if (error) {
    const axiosError = error instanceof AxiosError ? error : undefined;
    const status = axiosError?.response?.status;

    if (status === 403 || status === 404 || !story) {
      return (
        <div className="flex justify-center items-center min-h-[40vh]">
          <p className="text-gray-500 text-lg">Story not found</p>
        </div>
      );
    }

    return <ErrorMessage />;
  }

  if (!story) {
    return (
      <div className="flex justify-center items-center min-h-[40vh]">
        <p className="text-gray-500 text-lg">Story not found</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 flex-wrap">
            {/* Main Title */}
            <h1 className="text-3xl font-bold">{story.pages[0].title}</h1>
            {story.isDraft && (
              <span className="text-xs font-medium bg-yellow-500/20 text-yellow-400 px-2.5 py-0.5 rounded-full border border-yellow-500/30">
                Draft
              </span>
            )}
          </div>
          <p className="text-sm text-muted-foreground mt-1">
            by {story.author.username} &middot; {formatDate(story.createdAt)}
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {!story.isDraft && (
            <>
              <LikeButton
                isLiked={story.isLiked!}
                likeCount={story.likeCount}
                onToggle={() => toggleStoryLike()}
                isPending={isStoryLikePending}
                className="border border-border"
              />
              <NavLink
                href={`/stories/create?parentId=${story.id}`}
                asButton
                variant="default"
              >
                Create Reply
              </NavLink>
            </>
          )}

          {isAuthor && (
            <>
              {story.isDraft && (
                <PublishStoryModal storyId={story.id} pages={story.pages} />
              )}

              <NavLink href={`/stories/${story.id}/edit`} asButton>
                Edit
              </NavLink>

              <DeleteStoryModal storyId={story.id} />
            </>
          )}

          <NavLink href="/" asButton>
            Back to Stories
          </NavLink>
        </div>
      </div>

      {/* Parent story link */}
      <ParentStoryLink parent={story.parent} />

      {/* Page viewer */}
      <StoryPageViewer story={story} />

      {/* Children / Replies */}
      {story.children && story.children.length > 0 && (
        <RepliesStoryList
          storyChildren={story.children}
          isLoading={isLoading}
        />
      )}
    </div>
  );
}
