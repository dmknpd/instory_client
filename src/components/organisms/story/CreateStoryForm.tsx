"use client";

import { useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { handleApiError } from "@/src/lib/utils";

import { StoryForm, type StoryFormRef, type StoryPageEntry, type StoryFormValues } from "./StoryForm";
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
  const formRef = useRef<StoryFormRef>(null);

  const onSubmit = useCallback(
    (data: StoryFormValues) => {
      const ordered = data.pages.map((page, i) => ({
        ...page,
        order: i + 1,
      }));

      createStory(
        { pages: ordered, isDraft: data.isDraft ?? false, parentId },
        {
          onSuccess: (data) => {
            router.push(`/stories/${data.data.id}`);
          },
          onError: (error) =>
            handleApiError(error, formRef.current?.form, "Failed to create story"),
        },
      );
    },
    [createStory, parentId, router],
  );

  return (
    <StoryForm
      ref={formRef}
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
