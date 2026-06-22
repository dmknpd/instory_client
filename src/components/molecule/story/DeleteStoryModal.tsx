"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDeleteStory } from "@/src/hooks/story/useStory";
import { Button } from "@/src/components/ui/button";
import { ConfirmModal } from "@/src/components/molecule/ConfirmModal";
import { useAuthor } from "@/src/hooks/story/useAuthor";

interface DeleteStoryModalProps {
  storyId: number;
}

export function DeleteStoryModal({ storyId }: DeleteStoryModalProps) {
  const router = useRouter();
  const { isAuthor } = useAuthor(storyId);
  const { mutate: deleteStory, isPending } = useDeleteStory();
  const [open, setOpen] = useState(false);

  if (!isAuthor) return null;

  const onSubmit = () => {
    deleteStory(storyId, {
      onSuccess: () => {
        setOpen(false);
        router.push("/");
      },
    });
  };

  return (
    <ConfirmModal
      open={open}
      onOpenChange={setOpen}
      title="Delete Story"
      description="Are you sure you want to delete this story? This action cannot be undone."
      isLoading={isPending}
      confirmLabel="Delete"
      variant="destructive"
      onConfirm={onSubmit}
    >
      <Button variant="destructive" size="sm">
        Delete
      </Button>
    </ConfirmModal>
  );
}
