"use client";

import { useCallback } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { handleApiError } from "@/src/lib/utils";
import {
  CreateStoryPageFormData,
  createStoryPageFormSchema,
  type StoryPageFormData,
} from "@/src/services/validation/story/page.schema";
import { useCreatePage } from "@/src/hooks/useStory";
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
import { MediaUploadField } from "@/src/components/molecule/MediaUploadField";

interface AddPageFormProps {
  storyId: number;
  nextOrder: number;
  onCancel: () => void;
}

export function AddPageForm({
  storyId,
  nextOrder,
  onCancel,
}: AddPageFormProps) {
  const { mutate: createPage, isPending } = useCreatePage();

  const form = useForm<CreateStoryPageFormData>({
    resolver: zodResolver(createStoryPageFormSchema),
    defaultValues: {
      title: "",
      description: "",
      order: nextOrder,
      media: null,
    },
  });

  const errors = form.formState.errors;
  const watchedMedia = form.watch("media");

  const onFileSelect = useCallback(
    (file: File | null) => {
      form.setValue("media", file, {
        shouldValidate: true,
        shouldDirty: true,
      });
    },
    [form],
  );

  const onSubmit = useCallback(
    (data: StoryPageFormData) => {
      createPage(
        { storyId, data },
        {
          onSuccess: () => {
            form.reset();
            onCancel();
          },
          onError: (error) =>
            handleApiError(error, form, "Failed to create page"),
        },
      );
    },
    [createPage, storyId, form, onCancel],
  );

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup>
        <Card className="pb-8 border-dashed border-muted-foreground/30">
          <CardHeader>
            <CardTitle className="text-base">New Page</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Title */}
            <FormField control={form.control} name="title" label="Title" />

            {/* Description */}
            <FormTextarea
              control={form.control}
              name="description"
              label="Description"
              placeholder="Enter page description"
              rows={3}
            />

            {/* Media Upload */}
            <MediaUploadField
              id="new-page-file"
              label="Media"
              error={errors.media?.message}
              selectedFile={watchedMedia ?? null}
              onFileSelect={onFileSelect}
            />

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
                Create Page
              </Button>
            </div>
          </CardContent>
        </Card>
      </FieldGroup>
    </form>
  );
}
