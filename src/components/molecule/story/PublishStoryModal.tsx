"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { usePublishStory } from "@/src/hooks/story/useStory";
import { Button } from "@/src/components/ui/button";
import { ConfirmModal } from "@/src/components/molecule/ConfirmModal";
import type { Page } from "@/src/types/Story.type";

interface PublishStoryModalProps {
  storyId: number;
  pages: Page[];
}

export function PublishStoryModal({ storyId, pages }: PublishStoryModalProps) {
  const router = useRouter();
  const { mutate: publishStory, isPending } = usePublishStory();
  const [open, setOpen] = useState(false);

  const onSubmit = () => {
    publishStory(
      {
        id: storyId,
        pages: pages.map((page) => ({
          id: page.id,
          title: page.title,
          description: page.description,
          order: page.order,
        })),
      },
      {
        onSuccess: () => {
          setOpen(false);
          router.refresh();
        },
      },
    );
  };

  return (
    <ConfirmModal
      open={open}
      onOpenChange={setOpen}
      title="Publish Story"
      description="Are you sure you want to publish this story? It will become visible to everyone."
      isLoading={isPending}
      confirmLabel="Publish"
      onConfirm={onSubmit}
    >
      <Button variant="default" size="sm">
        Publish
      </Button>
    </ConfirmModal>
  );
}
