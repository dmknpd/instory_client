"use client";

import { Flame, Clock } from "lucide-react";
import { StoryList } from "@/src/components/organisms/story/StoryList";
import {
  useStoriesInfinite,
  usePopularStoriesPaginated,
} from "@/src/hooks/story/useStory";
import { InfiniteScrollSentinel } from "@/src/components/atom/InfiniteScrollSentinel";
import { Loader } from "@/src/components/atom/Loader";
import { ErrorMessage } from "@/src/components/atom/ErrorMessage";

export function HomePage() {
  const { data: popularData, isLoading: popularLoading } =
    usePopularStoriesPaginated({
      limit: 10,
      sortDir: "DESC",
    });

  const {
    data: newData,
    isLoading: newLoading,
    error: newError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useStoriesInfinite();

  if (newLoading) {
    return <Loader />;
  }

  if (newError) {
    return <ErrorMessage />;
  }

  const popularStories = popularData?.data ?? [];
  const newStories = newData?.pages.flatMap((page) => page.data) ?? [];
  const canLoadMore = hasNextPage && !isFetchingNextPage;

  return (
    <div className="space-y-10">
      {!popularLoading && popularStories.length > 0 && (
        <section>
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <Flame className="size-6 text-orange-500" />
            Popular
          </h2>
          <StoryList stories={popularStories} />
        </section>
      )}

      <section>
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <Clock className="size-6 text-blue-400" />
          Latest
        </h2>
        <StoryList stories={newStories} />

        <InfiniteScrollSentinel
          onIntersect={fetchNextPage}
          isLoading={isFetchingNextPage}
          enabled={canLoadMore}
        />

        {!hasNextPage && newStories.length > 0 && (
          <p className="text-center text-gray-500 py-6">All stories loaded</p>
        )}
      </section>
    </div>
  );
}
