"use client";

import { useStoriesInfinite } from "@/src/hooks/story/useStory";
import { StoryList } from "@/src/components/organisms/story/StoryList";
import { ProfileHeader } from "@/src/components/organisms/user/ProfileHeader";
import { Loader } from "lucide-react";
import { ErrorMessage } from "@/src/components/atom/ErrorMessage";
import { InfiniteScrollSentinel } from "@/src/components/atom/InfiniteScrollSentinel";
import { useMe } from "@/src/hooks/auth/useAuth";

export function ProfilePage() {
  const { user, isPending: isUserLoading } = useMe();
  const userId = user?.id;

  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useStoriesInfinite({ userId, enabled: !!userId });

  if (isUserLoading || isLoading) {
    return <Loader />;
  }

  if (error || !user) {
    return <ErrorMessage />;
  }

  const stories = data?.pages.flatMap((page) => page.data) ?? [];
  const canLoadMore = hasNextPage && !isFetchingNextPage;

  return (
    <div className="flex flex-col gap-8">
      <ProfileHeader user={user} />
      <div>
        <StoryList stories={stories} />
        <InfiniteScrollSentinel
          onIntersect={fetchNextPage}
          isLoading={isFetchingNextPage}
          enabled={canLoadMore}
        />

        {!hasNextPage && stories.length > 0 && (
          <p className="text-center text-gray-500 py-6">All stories loaded</p>
        )}
      </div>
    </div>
  );
}
