"use client";

import { useStoriesInfinite } from "@/src/hooks/story/useStory";
import { StoryList } from "@/src/components/organisms/story/StoryList";
import { ProfileHeader } from "@/src/components/organisms/user/ProfileHeader";
import { Loader } from "@/src/components/atom/Loader";
import { ErrorMessage } from "@/src/components/atom/ErrorMessage";
import { InfiniteScrollSentinel } from "@/src/components/atom/InfiniteScrollSentinel";
import { useMe } from "@/src/hooks/auth/useAuth";
import { useUser } from "@/src/hooks/user/useUser";
import { useParams } from "next/navigation";

export function ProfilePage() {
  const params = useParams<{ id?: string }>();
  const targetUserId = params.id ? Number(params.id) : undefined;

  const { user: me, isPending: isMeLoading } = useMe();
  const isOwnProfile = !targetUserId || targetUserId === me?.id;

  const { data: otherUserData, isLoading: isOtherLoading } = useUser(
    targetUserId,
    { enabled: !isOwnProfile },
  );

  const user = isOwnProfile ? me : otherUserData?.data;
  const isUserLoading = isOwnProfile ? isMeLoading : isOtherLoading;
  const resolvedUserId = user?.id;

  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useStoriesInfinite({ userId: resolvedUserId, enabled: !!resolvedUserId });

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
