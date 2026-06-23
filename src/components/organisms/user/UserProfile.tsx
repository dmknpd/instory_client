"use client";

import { useStoriesInfinite } from "@/src/hooks/story/useStory";
import { StoryList } from "@/src/components/organisms/story/StoryList";
import { ProfileHeader } from "@/src/components/organisms/user/ProfileHeader";
import { Loader } from "@/src/components/atom/Loader";
import { ErrorMessage } from "@/src/components/atom/ErrorMessage";
import { InfiniteScrollSentinel } from "@/src/components/atom/InfiniteScrollSentinel";
import { User } from "@/src/types/User.type";

interface UserProfileProps {
  user: User;
  isOwnProfile: boolean;
}

export function UserProfile({ user, isOwnProfile }: UserProfileProps) {
  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useStoriesInfinite({ userId: user.id, enabled: true });

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return <ErrorMessage />;
  }

  const stories = data?.pages.flatMap((page) => page.data) ?? [];
  const canLoadMore = hasNextPage && !isFetchingNextPage;

  return (
    <div className="flex flex-col gap-8">
      <ProfileHeader user={user} isOwnProfile={isOwnProfile} />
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
