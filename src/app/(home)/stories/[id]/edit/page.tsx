import { notFound } from "next/navigation";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { EditStoryPage } from "@/src/components/pages/story/EditStoryPage";
import { storyKeys } from "@/src/hooks/story/storyKeys";
import { storyApi } from "@/src/services/api/story/story.api";
import { ApiError } from "@/src/services/api/api";
import { authApi } from "@/src/services/api/auth/auth.api";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const storyId = Number(id);
  const queryClient = new QueryClient();

  try {
    await Promise.all([
      queryClient.prefetchQuery({
        queryKey: storyKeys.detail(storyId),
        queryFn: () => storyApi.getStory(storyId),
      }),
      queryClient.prefetchQuery({
        queryKey: ["me"],
        queryFn: () => authApi.me(),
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
      <EditStoryPage />
    </HydrationBoundary>
  );
}
