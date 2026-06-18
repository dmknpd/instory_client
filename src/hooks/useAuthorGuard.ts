"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthor } from "@/src/hooks/story/useAuthor";

interface UseAuthorGuardOptions {
  redirectTo?: string;
}

export function useAuthorGuard(
  storyId: number,
  options?: UseAuthorGuardOptions,
) {
  const { isAuthor, isLoading, story, error } = useAuthor(storyId);
  const router = useRouter();
  const redirectTo = options?.redirectTo ?? `/stories/${storyId}`;

  useEffect(() => {
    if (!isLoading && story && !isAuthor) {
      router.push(redirectTo);
    }
  }, [isLoading, story, isAuthor, router, redirectTo]);

  return { isAuthor, isLoading, story, error };
}
