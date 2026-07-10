import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { HomePage } from "@/src/components/pages/story/HomePage";
import { storyKeys } from "@/src/hooks/story/storyKeys";
import { storyApi } from "@/src/services/api/story/story.api";

export default async function Page() {
  const queryClient = new QueryClient();

  await Promise.allSettled([
    queryClient.prefetchQuery({
      queryKey: storyKeys.popularList(1, 10, "DESC"),
      queryFn: () => storyApi.getPopularStoriesPaginated(1, 10, "DESC"),
    }),
    queryClient.prefetchInfiniteQuery({
      queryKey: storyKeys.infiniteList(20, "DESC"),
      queryFn: ({ pageParam }) =>
        storyApi.getStoriesPaginated(pageParam, 20, "DESC"),
      initialPageParam: 1,
    }),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <HomePage />
    </HydrationBoundary>
  );
}
