"use client";

import { GripVerticalIcon, Trash2Icon } from "lucide-react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { UseFormReturn } from "react-hook-form";

import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { FormField } from "@/src/components/molecule/FormField";
import { FormTextarea } from "@/src/components/molecule/FormTextarea";
import { MediaUploadField } from "@/src/components/molecule/MediaUploadField";
import { ClickableMedia } from "@/src/components/organisms/ClickableMedia";
import type {
  StoryFormValues,
  StoryPageEntry,
} from "@/src/components/organisms/story/StoryForm";

export interface SortablePageCardProps {
  field: { id: string };
  index: number;
  entry: StoryPageEntry | undefined;
  hasExistingMedia: boolean | undefined;
  fieldsLength: number;
  form: UseFormReturn<StoryFormValues>;
  getPageMediaError: (index: number) => string | undefined;
  onRemove: (index: number) => void;
}

export function SortablePageCard({
  field,
  index,
  entry,
  hasExistingMedia,
  fieldsLength,
  form,
  getPageMediaError,
  onRemove,
}: SortablePageCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: field.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <Card
      ref={setNodeRef}
      style={style}
      className={`pb-8 ${isDragging ? "opacity-50 z-10" : ""}`}
    >
      <CardHeader className="flex flex-row items-center justify-between gap-4">
        <CardTitle className="text-base">Page {index + 1}</CardTitle>
        {fieldsLength > 1 && (
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              onClick={() => onRemove(index)}
              aria-label={`Remove page ${index + 1}`}
            >
              <Trash2Icon className="size-4 text-destructive" />
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground"
              aria-label={`Drag to reorder page ${index + 1}`}
              {...attributes}
              {...listeners}
            >
              <GripVerticalIcon className="size-4" />
            </Button>
          </div>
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

        {hasExistingMedia && entry?.mediaPreview && (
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
}
