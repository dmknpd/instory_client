import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { DraftsListPage } from "@/src/components/pages/story/DraftsListPage";
import { storyKeys } from "@/src/hooks/story/storyKeys";
import { storyApi } from "@/src/services/api/story/story.api";

export default async function Page() {
  const queryClient = new QueryClient();

  await queryClient.prefetchInfiniteQuery({
    queryKey: storyKeys.infiniteDraftList(20, "DESC"),
    queryFn: ({ pageParam }) =>
      storyApi.getDraftsPaginated(pageParam, 20, "DESC"),
    initialPageParam: 1,
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <DraftsListPage />
    </HydrationBoundary>
  );
}
