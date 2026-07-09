"use client";

import { useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { handleApiError } from "@/src/lib/utils";
import { buildPublicUrl, buildSrcSet } from "@/src/lib/story/utils";

import {
  StoryForm,
  type StoryFormRef,
  type StoryPageEntry,
  type StoryFormValues,
} from "./StoryForm";
import { useUpdateStory } from "@/src/hooks/story/useStory";
import type { Story } from "@/src/types/Story.type";

interface EditStoryFormProps {
  story: Story;
}

export function EditStoryForm({ story }: EditStoryFormProps) {
  const router = useRouter();
  const { mutate: updateStory, isPending } = useUpdateStory();
  const formRef = useRef<StoryFormRef>(null);

  const isDraft = story.isDraft;

  const defaultPages: StoryPageEntry[] = (story.pages ?? [])
    .sort((a, b) => a.order - b.order)
    .map((page) => ({
      id: page.id,
      title: page.title,
      description: page.description ?? "",
      order: page.order,
      mediaPreview: page.media
        ? {
            url: buildPublicUrl(page.media.path) ?? "",
            srcSet: buildSrcSet(page.media.srcSet) ?? undefined,
            type: page.media.type,
          }
        : undefined,
    }));

  const onSubmit = useCallback(
    (data: StoryFormValues) => {
      updateStory(
        { id: story.id, data: { pages: data.pages, isDraft: data.isDraft } },
        {
          onSuccess: () => router.push(`/stories/${story.id}`),
          onError: (error) =>
            handleApiError(error, formRef.current?.form, "Failed to update story"),
        },
      );
    },
    [updateStory, story.id, router],
  );

  return (
    <StoryForm
      ref={formRef}
      mode="edit"
      defaultPages={defaultPages}
      submitLabel={isDraft ? "Publish" : "Save Changes"}
      isPending={isPending}
      showDraftButton={isDraft}
      onSubmit={onSubmit}
    />
  );
}
