"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { handleApiError } from "@/src/lib/utils";

import { StoryForm, type StoryPageEntry, type StoryFormValues } from "./StoryForm";
import { useCreateStory } from "@/src/hooks/story/useStory";

interface CreateStoryFormProps {
  parentId?: number;
}

const defaultPage = (): StoryPageEntry => ({
  title: "",
  description: "",
  order: 1,
});

export function CreateStoryForm({ parentId }: CreateStoryFormProps) {
  const router = useRouter();
  const { mutate: createStory, isPending } = useCreateStory();

  const onSubmit = useCallback(
    (data: StoryFormValues) => {
      const ordered = data.pages.map((page, i) => ({
        ...page,
        order: i + 1,
      }));

      createStory(
        { pages: ordered, isDraft: data.isDraft ?? false, parentId },
        {
          onSuccess: (response) => {
            const newStoryId = response.data.data.id;
            router.push(`/stories/${newStoryId}`);
          },
          onError: (error) =>
            handleApiError(error, undefined, "Failed to create story"),
        },
      );
    },
    [createStory, parentId, router],
  );

  return (
    <StoryForm
      mode="create"
      defaultPages={[defaultPage()]}
      submitLabel="Create Story"
      isPending={isPending}
      showDraftButton
      onSubmit={onSubmit}
      onCancel={() => router.back()}
    />
  );
}
