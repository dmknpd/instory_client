import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { StoryPage } from "@/src/components/pages/story/StoryPage";
import { storyKeys } from "@/src/hooks/story/storyKeys";
import { storyApi } from "@/src/services/api/story/story.api";
import { ApiError } from "@/src/services/api/api";
import { authApi } from "@/src/services/api/auth/auth.api";

const getCachedStory = cache((id: number) => storyApi.getStory(id));

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const storyId = Number(id);

  try {
    const data = await getCachedStory(storyId);
    const story = data.data;
    const title = story.pages[0]?.title ?? "Story";
    const description =
      story.pages[0]?.description ?? `A story by ${story.author.username}`;
    const image = story.pages[0]?.media?.thumbnail;

    return {
      title: `${title} — Instory`,
      description,
      openGraph: {
        title,
        description,
        ...(image && { images: [image] }),
      },
    };
  } catch {
    return { title: "Story — Instory" };
  }
}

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
        queryFn: () => getCachedStory(storyId),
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
      <StoryPage />
    </HydrationBoundary>
  );
}
