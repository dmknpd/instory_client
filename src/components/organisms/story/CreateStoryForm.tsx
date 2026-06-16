"use client";

import { useCallback } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { handleApiError } from "@/src/lib/utils";
import { PlusIcon, Trash2Icon } from "lucide-react";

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
import {
  createStoryFormSchema,
  type CreateStoryFormDataWithFiles,
} from "@/src/services/validation/story/story.schema";
import { useCreateStory } from "@/src/hooks/useStory";

const PAGE_LIMIT = 7;

const createDefaultPage =
  (): CreateStoryFormDataWithFiles["pages"][number] => ({
    title: "",
    description: "",
    order: 1,
    media: null,
  });

interface CreateStoryFormProps {
  parentId?: number;
}

export function CreateStoryForm({ parentId }: CreateStoryFormProps) {
  const router = useRouter();
  const { mutate: createStory, isPending } = useCreateStory();

  const form = useForm<CreateStoryFormDataWithFiles>({
    resolver: zodResolver(createStoryFormSchema),
    defaultValues: {
      pages: [createDefaultPage()],
      isDraft: false,
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "pages",
  });

  const errors = form.formState.errors;
  const watchedPages = form.watch("pages");

  const addPage = useCallback(() => {
    if (fields.length >= PAGE_LIMIT) return;
    append(createDefaultPage());
  }, [append, fields.length]);

  const removePage = useCallback(
    (index: number) => {
      if (fields.length <= 1) return;
      remove(index);
    },
    [remove, fields.length],
  );

  const onFileSelect = useCallback(
    (index: number, file: File | null) => {
      form.setValue(`pages.${index}.media`, file, {
        shouldValidate: true,
        shouldDirty: true,
      });
    },
    [form],
  );

  const onSubmit = useCallback(
    (data: CreateStoryFormDataWithFiles) => {
      const ordered = data.pages.map((page, i) => ({
        ...page,
        order: i + 1,
      }));

      createStory(
        { ...data, pages: ordered, parentId },
        {
          onSuccess: () => router.push(parentId ? `/stories/${parentId}` : "/"),
          onError: (error) =>
            handleApiError(error, form, "Failed to create story"),
        },
      );
    },
    [createStory, form, parentId, router],
  );

  const submitWithDraft = useCallback(
    (draft: boolean) => {
      form.setValue("isDraft", draft);
      form.handleSubmit(onSubmit)();
    },
    [form, onSubmit],
  );

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <FieldGroup>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Pages</h2>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addPage}
              disabled={fields.length >= PAGE_LIMIT}
            >
              <PlusIcon className="size-4" />
              Add Page
            </Button>
          </div>

          {errors.pages?.root && (
            <p className="text-destructive text-sm">
              {errors.pages.root.message}
            </p>
          )}

          {fields.map((field, index) => (
            <Card key={field.id} className="pb-8">
              <CardHeader className="flex flex-row items-center justify-between gap-4">
                <CardTitle className="text-base">Page {index + 1}</CardTitle>
                {fields.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => removePage(index)}
                    aria-label={`Remove page ${index + 1}`}
                  >
                    <Trash2Icon className="size-4 text-destructive" />
                  </Button>
                )}
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Title */}
                <FormField
                  control={form.control}
                  name={`pages.${index}.title`}
                  label="Title"
                />

                {/* Description */}
                <FormTextarea
                  control={form.control}
                  name={`pages.${index}.description`}
                  label="Description (optional)"
                  placeholder="Enter page description"
                  rows={3}
                />

                {/* Media Upload */}
                <FileField
                  id={`page-${index}-file`}
                  label="Media"
                  accept="image/*,video/*"
                  error={errors.pages?.[index]?.media?.message}
                  onFileSelect={(file) => onFileSelect(index, file)}
                />

                {watchedPages?.[index]?.media && (
                  <ClickableMedia
                    file={watchedPages[index].media}
                    isVideo={watchedPages[index].media.type.startsWith(
                      "video/",
                    )}
                  />
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex items-center gap-4 pt-4">
          <Button type="button" variant="outline" onClick={() => router.back()}>
            Cancel
          </Button>

          <Button
            type="button"
            variant="secondary"
            onClick={() => submitWithDraft(true)}
            isLoading={isPending}
            className="ml-auto"
          >
            Save as Draft
          </Button>

          <Button type="submit" isLoading={isPending}>
            Create Story
          </Button>
        </div>
      </FieldGroup>
    </form>
  );
}
