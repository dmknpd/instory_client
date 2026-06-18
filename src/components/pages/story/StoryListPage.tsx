"use client";

import { StoryList } from "@/src/components/organisms/story/StoryList";
import { useStoriesInfinite } from "@/src/hooks/story/useStory";
import { InfiniteScrollSentinel } from "@/src/components/atom/InfiniteScrollSentinel";
import { Loader } from "@/src/components/atom/Loader";
import { ErrorMessage } from "@/src/components/atom/ErrorMessage";

export function StoryListPage() {
  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useStoriesInfinite();

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return <ErrorMessage />;
  }

  const stories = data?.pages.flatMap((page) => page.data) ?? [];
  const canLoadMore = hasNextPage && !isFetchingNextPage;

  return (
    <>
      <StoryList stories={stories} />

      <InfiniteScrollSentinel
        onIntersect={fetchNextPage}
        isLoading={isFetchingNextPage}
        enabled={canLoadMore}
      />

      {!hasNextPage && stories.length > 0 && (
        <p className="text-center text-gray-500 py-6">All stories loaded</p>
      )}
    </>
  );
}
