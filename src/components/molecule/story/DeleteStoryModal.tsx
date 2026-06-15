"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useDeleteStory } from "@/src/hooks/useStory";
import { useMe } from "@/src/hooks/useAuth";
import { Button } from "../../ui/button";
import { ConfirmModal } from "../ConfirmModal";

interface DeleteStoryModalProps {
  storyId: number;
  authorId: number;
}

export function DeleteStoryModal({ storyId, authorId }: DeleteStoryModalProps) {
  const router = useRouter();
  const { user } = useMe();
  const { mutate: deleteStory, isPending } = useDeleteStory();
  const [open, setOpen] = useState(false);

  const isAuthor = user?.id === authorId;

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
