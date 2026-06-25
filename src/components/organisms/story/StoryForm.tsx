"use client";

import {
  useCallback,
  forwardRef,
  useImperativeHandle,
  type ForwardedRef,
} from "react";
import {
  useFieldArray,
  useForm,
  type FieldErrors,
  type Resolver,
  type UseFormReturn,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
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
import { MediaUploadField } from "@/src/components/molecule/MediaUploadField";
import { ClickableMedia } from "@/src/components/organisms/ClickableMedia";
import {
  createStoryFormSchema,
  editStoryFormSchema,
  type StoryFormPageData,
} from "@/src/services/validation/story/story.schema";

const PAGE_LIMIT = 7;

// --- Shared form values type ---
// Covers both create and edit modes: pages always present, isDraft only in create.
export interface StoryFormValues {
  pages: StoryFormPageData[];
  isDraft?: boolean;
}

export interface StoryPageEntry {
  id?: number;
  title: string;
  description?: string;
  order: number;
  mediaPreview?: {
    url: string;
    srcSet?: string;
    type: "image" | "video";
  };
}

export interface StoryFormRef {
  form: UseFormReturn<StoryFormValues>;
}

interface StoryFormProps {
  mode: "create" | "edit";
  defaultPages: StoryPageEntry[];
  submitLabel: string;
  isPending: boolean;
  showDraftButton?: boolean;
  onSubmit: (data: StoryFormValues) => void;
  onCancel?: () => void;
}

function createDefaultPage(): StoryFormPageData {
  return {
    title: "",
    description: "",
    order: 1,
    media: null,
  };
}

export const StoryForm = forwardRef(function StoryForm(
  {
    mode,
    defaultPages,
    submitLabel,
    isPending,
    showDraftButton = false,
    onSubmit,
    onCancel,
  }: StoryFormProps,
  ref: ForwardedRef<StoryFormRef>,
) {
  const defaultFormPages: StoryFormPageData[] = defaultPages.map((p) => ({
    id: p.id,
    title: p.title,
    description: p.description ?? "",
    order: p.order,
    media: null,
  }));

  const form = useForm<StoryFormValues>({
    resolver: zodResolver(
      mode === "create" ? createStoryFormSchema : editStoryFormSchema,
    ),
    defaultValues: { pages: defaultFormPages, isDraft: false },
  });

  useImperativeHandle(ref, () => ({ form }), [form]);

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "pages",
  });

  const errors: FieldErrors<StoryFormValues> = form.formState.errors;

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

  const handleDraftSubmit = useCallback(() => {
    form.setValue("isDraft", true);
    form.handleSubmit(onSubmit)();
  }, [form, onSubmit]);

  // Type-safe helpers for nested field-array errors.
  // pages root error (e.g. "at least one page required" from superRefine on the whole array)
  const pagesRootError = errors.pages?.root;
  // Per-page media error: errors.pages is FieldErrors<StoryFormPageData>[]
  const getPageMediaError = (index: number) =>
    (errors.pages as FieldErrors<StoryFormPageData>[])?.[index]?.media?.message;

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

          {pagesRootError && (
            <p className="text-destructive text-sm">{pagesRootError.message}</p>
          )}

          {fields.map((field, index) => {
            const pageId = form.getValues(`pages.${index}.id`);

            const entry =
              pageId != null
                ? defaultPages.find((p) => p.id === pageId)
                : undefined;

            const hasExistingMedia =
              mode === "edit" &&
              entry?.mediaPreview &&
              !form.watch(`pages.${index}.media`);

            return (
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
                  <FormField
                    control={form.control}
                    name={`pages.${index}.title`}
                    label="Title"
                  />

                  <FormTextarea
                    control={form.control}
                    name={`pages.${index}.description`}
                    label="Description (optional)"
                    placeholder="Enter page description"
                    rows={3}
                  />

                  <MediaUploadField
                    control={form.control}
                    name={`pages.${index}.media`}
                    id={`page-${index}-file`}
                    label="Media"
                    error={getPageMediaError(index)}
                  />

                  {hasExistingMedia && entry!.mediaPreview && (
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Current Media</p>
                      <ClickableMedia
                        url={entry.mediaPreview.url}
                        srcSet={entry.mediaPreview.srcSet}
                        isVideo={entry.mediaPreview.type === "video"}
                        alt={entry.title}
                      />
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="flex items-center gap-4 pt-4">
          {onCancel && (
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
          )}

          {showDraftButton && (
            <Button
              type="button"
              variant="secondary"
              onClick={handleDraftSubmit}
              isLoading={isPending}
              className="ml-auto"
            >
              Save as Draft
            </Button>
          )}

          <Button
            type="submit"
            isLoading={isPending}
            className={!showDraftButton ? "ml-auto" : ""}
          >
            {submitLabel}
          </Button>
        </div>
      </FieldGroup>
    </form>
  );
});
