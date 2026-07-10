import { notFound } from "next/navigation";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { UserPage } from "@/src/components/pages/user/UserPage";
import { userKeys } from "@/src/hooks/user/userKeys";
import { storyKeys } from "@/src/hooks/story/storyKeys";
import { storyApi } from "@/src/services/api/story/story.api";
import { userApi } from "@/src/services/api/user/user.api";
import { ApiError } from "@/src/services/api/api";
import { authApi } from "@/src/services/api/auth/auth.api";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const userId = Number(id);
  const queryClient = new QueryClient();

  try {
    await Promise.all([
      queryClient.prefetchQuery({
        queryKey: ["me"],
        queryFn: () => authApi.me(),
      }),
      queryClient.prefetchQuery({
        queryKey: userKeys.detail(userId),
        queryFn: () => userApi.getUser(userId),
      }),
      queryClient.prefetchInfiniteQuery({
        queryKey: storyKeys.infiniteList(20, "DESC", userId),
        queryFn: ({ pageParam }) =>
          storyApi.getStoriesPaginated(pageParam, 20, "DESC", userId),
        initialPageParam: 1,
      }),
    ]);
  } catch (error) {
    if (
      error instanceof ApiError &&
      (error.status === 404 || error.status === 403)
    ) {
      notFound();
    }
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <UserPage />
    </HydrationBoundary>
  );
}
