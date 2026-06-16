"use client";

import { useState, useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { handleApiError } from "@/src/lib/utils";
import {
  updateStoryPageFormSchema,
  type UpdateStoryPageFormData,
} from "@/src/services/validation/story/page.schema";
import { useUpdatePage, useDeletePage } from "@/src/hooks/usePage";
import type { Page } from "@/src/types/Story.type";
import { getMediaUrl } from "@/src/lib/story/utils";
import { Trash2Icon } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { FieldGroup } from "@/src/components/ui/field";
import { FormField } from "@/src/components/molecule/FormField";
import { FormTextarea } from "@/src/components/molecule/FormTextarea";
import { FileField } from "@/src/components/molecule/FileField";
import { ClickableMedia } from "@/src/components/organisms/ClickableMedia";
import { ConfirmModal } from "@/src/components/molecule/ConfirmModal";

interface EditPageFormProps {
  storyId: number;
  page: Page;
}

export function EditPageForm({ storyId, page }: EditPageFormProps) {
  const { mutate: updatePage, isPending: isUpdatePending } = useUpdatePage();
  const { mutate: deletePage, isPending: isDeletePending } = useDeletePage();
  const [deleteOpen, setDeleteOpen] = useState(false);

  const form = useForm<UpdateStoryPageFormData>({
    resolver: zodResolver(updateStoryPageFormSchema),
    defaultValues: {
      title: page.title,
      description: page.description ?? "",
      order: page.order,
      media: null,
    },
  });

  const isPending = isUpdatePending || isDeletePending;

  const [newMediaFile, setNewMediaFile] = useState<File | null>(null);
  const currentMediaUrl = getMediaUrl(page.media);

  const onFileSelect = useCallback(
    (file: File | null) => {
      setNewMediaFile(file);
      form.setValue("media", file, { shouldValidate: true, shouldDirty: true });
    },
    [form],
  );

  const onCancel = useCallback(() => {
    form.reset({
      title: page.title,
      description: page.description ?? "",
      order: page.order,
      media: null,
    });
    setNewMediaFile(null);
  }, [form, page]);

  const onSubmit = useCallback(
    (data: UpdateStoryPageFormData) => {
      updatePage(
        { storyId, id: page.id, data },
        {
          onError: (error) =>
            handleApiError(error, form, "Failed to update page"),
        },
      );
    },
    [updatePage, storyId, page.id, form],
  );

  const onDelete = useCallback(() => {
    deletePage(
      { storyId, id: page.id },
      {
        onSettled: () => {
          setDeleteOpen(false);
        },
      },
    );
  }, [deletePage, storyId, page.id]);

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup>
        <Card className="pb-8">
          <CardHeader className="flex flex-row items-center justify-between gap-4">
            <CardTitle className="text-base">Page {page.order}</CardTitle>
            <Button
              type="button"
              variant="destructive"
              size="icon"
              disabled={isPending}
              onClick={() => setDeleteOpen(true)}
            >
              <Trash2Icon className="size-4" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Title */}
            <FormField control={form.control} name="title" label="Title" />

            {/* Description */}
            <FormTextarea
              control={form.control}
              name="description"
              label="Description (optional)"
              placeholder="Enter page description"
              rows={3}
            />

            {/* Replace media */}
            <FileField
              id={`page-${page.id}-file`}
              label="Media (optional)"
              accept="image/*,video/*"
              error={form.formState.errors.media?.message}
              onFileSelect={onFileSelect}
            />

            {/* Media preview */}
            {newMediaFile && (
              <ClickableMedia
                file={newMediaFile}
                isVideo={newMediaFile.type.startsWith("video/")}
              />
            )}

            {currentMediaUrl && !newMediaFile && (
              <div className="space-y-2">
                <p className="text-sm font-medium">Current Media</p>
                <ClickableMedia
                  url={currentMediaUrl}
                  isVideo={page.media.type === "video"}
                  alt={page.title}
                />
              </div>
            )}
            {/* Actions */}
            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                disabled={isPending}
                onClick={onCancel}
              >
                Cancel
              </Button>
              <Button type="submit" isLoading={isPending}>
                Save Changes
              </Button>
            </div>
          </CardContent>
        </Card>
      </FieldGroup>

      <ConfirmModal
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="Delete Page"
        description="Are you sure you want to delete this page? This action cannot be undone."
        confirmLabel="Delete"
        variant="destructive"
        isLoading={isDeletePending}
        onConfirm={onDelete}
      />
    </form>
  );
}
