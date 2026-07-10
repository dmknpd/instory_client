import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { CreateStoryPage } from "@/src/components/pages/story/CreateStoryPage";
import { storyKeys } from "@/src/hooks/story/storyKeys";
import { storyApi } from "@/src/services/api/story/story.api";
import { Suspense } from "react";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ parentId?: string }>;
}) {
  const { parentId: parentIdParam } = await searchParams;
  const parentIdNum = Number(parentIdParam);
  const parentId =
    parentIdParam && !isNaN(parentIdNum) ? parentIdNum : undefined;

  const queryClient = new QueryClient();

  if (parentId) {
    const data = await storyApi.getStory(parentId);
    queryClient.setQueryData(storyKeys.detail(parentId), data);
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Suspense>
        <CreateStoryPage />
      </Suspense>
    </HydrationBoundary>
  );
}
