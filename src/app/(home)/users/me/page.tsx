import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { UserPage } from "@/src/components/pages/user/UserPage";
import { storyKeys } from "@/src/hooks/story/storyKeys";
import { storyApi } from "@/src/services/api/story/story.api";
import { authApi } from "@/src/services/api/auth/auth.api";

export default async function Page() {
  const queryClient = new QueryClient();

  const meData = await authApi.me();
  queryClient.setQueryData(["me"], meData);
  const myId = meData?.data?.id;

  if (myId) {
    await queryClient.prefetchInfiniteQuery({
      queryKey: storyKeys.infiniteList(20, "DESC", myId),
      queryFn: ({ pageParam }) =>
        storyApi.getStoriesPaginated(pageParam, 20, "DESC", myId),
      initialPageParam: 1,
    });
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <UserPage />
    </HydrationBoundary>
  );
}
