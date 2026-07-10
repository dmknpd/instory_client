import type { Metadata } from "next";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { StoryPage } from "@/src/components/pages/story/StoryPage";
import { storyKeys } from "@/src/hooks/story/storyKeys";
import { storyApi } from "@/src/services/api/story/story.api";
import { authApi } from "@/src/services/api/auth/auth.api";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const storyId = Number(id);

  try {
    const data = await storyApi.getStory(storyId);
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

  await Promise.allSettled([
    queryClient.prefetchQuery({
      queryKey: storyKeys.detail(storyId),
      queryFn: () => storyApi.getStory(storyId),
    }),
    queryClient.prefetchQuery({
      queryKey: ["me"],
      queryFn: () => authApi.me(),
    }),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <StoryPage />
    </HydrationBoundary>
  );
}
