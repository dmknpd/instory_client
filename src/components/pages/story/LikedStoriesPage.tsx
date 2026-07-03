"use client";

import { StoryList } from "@/src/components/organisms/story/StoryList";
import { useLikedStoriesInfinite } from "@/src/hooks/story/useStory";
import { InfiniteScrollSentinel } from "@/src/components/atom/InfiniteScrollSentinel";
import { Loader } from "@/src/components/atom/Loader";
import { ErrorMessage } from "@/src/components/atom/ErrorMessage";

export function LikedStoriesPage() {
  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useLikedStoriesInfinite();

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return <ErrorMessage />;
  }

  const stories = data?.pages.flatMap((page) => page.data) ?? [];
  const canLoadMore = hasNextPage && !isFetchingNextPage;

  if (stories.length === 0) {
    return (
      <>
        <h1 className="text-2xl font-bold mb-6">Liked Stories</h1>
        <p className="text-center text-gray-500 py-12">No liked stories yet</p>
      </>
    );
  }

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Liked Stories</h1>

      <StoryList stories={stories} />

      <InfiniteScrollSentinel
        onIntersect={fetchNextPage}
        isLoading={isFetchingNextPage}
        enabled={canLoadMore}
      />

      {!hasNextPage && (
        <p className="text-center text-gray-500 py-6">All liked stories loaded</p>
      )}
    </>
  );
}
