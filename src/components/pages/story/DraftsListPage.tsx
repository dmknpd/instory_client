"use client";

import { StoryList } from "@/src/components/organisms/story/StoryList";
import { useDraftsInfinite } from "@/src/hooks/story/useStory";
import { InfiniteScrollSentinel } from "@/src/components/atom/InfiniteScrollSentinel";
import { Loader } from "@/src/components/atom/Loader";
import { ErrorMessage } from "@/src/components/atom/ErrorMessage";

export function DraftsListPage() {
  const {
    data,
    isLoading,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useDraftsInfinite();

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
        <h1 className="text-2xl font-bold mb-6">My Drafts</h1>
        <p className="text-center text-gray-500 py-12">No drafts yet</p>
      </>
    );
  }

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">My Drafts</h1>

      <StoryList stories={stories} />

      <InfiniteScrollSentinel
        onIntersect={fetchNextPage}
        isLoading={isFetchingNextPage}
        enabled={canLoadMore}
      />

      {!hasNextPage && (
        <p className="text-center text-gray-500 py-6">All drafts loaded</p>
      )}
    </>
  );
}
