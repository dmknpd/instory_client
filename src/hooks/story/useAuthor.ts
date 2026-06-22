"use client";

import { useMe } from "@/src/hooks/auth/useAuth";
import { useStory } from "@/src/hooks/story/useStory";

export function useAuthor(storyId: number) {
  const { user, isPending: isUserPending } = useMe();
  const { data, isLoading: isStoryLoading, error } = useStory(storyId);

  const story = data?.data;
  const isAuthor = user?.id === story?.author.id;
  const isLoading = isUserPending || isStoryLoading;

  return { isAuthor, isLoading, story, error };
}
