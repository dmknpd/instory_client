"use client";

import {
  useCallback,
  useMemo,
  useState,
  forwardRef,
  useImperativeHandle,
  type ForwardedRef,
} from "react";
import {
  useFieldArray,
  useForm,
  type FieldErrors,
  type UseFormReturn,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  KeyboardSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { GripVerticalIcon, PlusIcon } from "lucide-react";

import { Button } from "@/src/components/ui/button";
import { Card, CardHeader, CardTitle } from "@/src/components/ui/card";
import { FieldGroup } from "@/src/components/ui/field";
import { SortablePageCard } from "@/src/components/molecule/story/SortablePageCard";
import {
  createStoryFormSchema,
  editStoryFormSchema,
  type StoryFormPageData,
} from "@/src/services/validation/story/story.schema";
import { MediaType } from "@/src/types/Story.type";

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
    type: MediaType;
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

  const { fields, append, remove, move } = useFieldArray({
    control: form.control,
    name: "pages",
  });

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );

  const [activePage, setActivePage] = useState<{
    id: string;
    index: number;
  } | null>(null);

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

  const handleCancel = useCallback(() => {
    form.reset();
  }, [form]);

  const handleDraftSubmit = useCallback(() => {
    form.setValue("isDraft", true);
    form.handleSubmit(onSubmit)();
  }, [form, onSubmit]);

  const handleDragStart = useCallback(
    (event: DragStartEvent) => {
      const { active } = event;
      const index = fields.findIndex((f) => f.id === active.id);
      setActivePage({ id: String(active.id), index });
    },
    [fields],
  );

  const handleDragEnd = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;

      setActivePage(null);

      if (!over || active.id === over.id) return;

      const oldIndex = fields.findIndex((f) => f.id === active.id);
      const newIndex = fields.findIndex((f) => f.id === over.id);

      if (oldIndex === -1 || newIndex === -1) return;

      move(oldIndex, newIndex);

      // Sync order values to match new visual positions
      fields.forEach((_, i) => {
        form.setValue(`pages.${i}.order`, i + 1);
      });
    },
    [fields, form, move],
  );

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

          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={fields.map((f) => f.id)}
              strategy={verticalListSortingStrategy}
            >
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
                  <SortablePageCard
                    key={field.id}
                    field={field}
                    index={index}
                    entry={entry}
                    hasExistingMedia={hasExistingMedia}
                    fieldsLength={fields.length}
                    form={form}
                    getPageMediaError={getPageMediaError}
                    onRemove={removePage}
                  />
                );
              })}
            </SortableContext>
            <DragOverlay>
              {activePage ? (
                <Card className="pb-8 shadow-lg">
                  <CardHeader className="flex flex-row items-center justify-between gap-4">
                    <CardTitle className="text-base">
                      Page {activePage.index + 1}
                    </CardTitle>
                    {fields.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-sm"
                        className="cursor-grabbing text-muted-foreground"
                        disabled
                      >
                        <GripVerticalIcon className="size-4" />
                      </Button>
                    )}
                  </CardHeader>
                </Card>
              ) : null}
            </DragOverlay>
          </DndContext>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-4 sm:flex sm:items-center sm:gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={handleCancel}
            className="w-full sm:w-auto"
          >
            Cancel
          </Button>

          {showDraftButton && (
            <Button
              type="button"
              variant="secondary"
              onClick={handleDraftSubmit}
              isLoading={isPending}
              className="w-full sm:ml-auto sm:w-auto"
            >
              Save as Draft
            </Button>
          )}

          <Button
            type="submit"
            isLoading={isPending}
            className={
              showDraftButton
                ? "col-span-2 w-full sm:w-auto"
                : "col-start-2 w-full sm:col-start-auto sm:ml-auto sm:w-auto"
            }
          >
            {submitLabel}
          </Button>
        </div>
      </FieldGroup>
    </form>
  );
});
