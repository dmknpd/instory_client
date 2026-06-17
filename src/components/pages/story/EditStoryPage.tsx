"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useStory } from "@/src/hooks/useStory";
import { Loader } from "../../atom/Loader";
import { ErrorMessage } from "../../atom/ErrorMessage";
import { Button } from "../../ui/button";
import { EditPageForm } from "../../organisms/story/EditPageForm";
import { AddPageForm } from "../../organisms/story/AddPageForm";
import { PlusIcon } from "lucide-react";

const PAGE_LIMIT = 7;

export function EditStoryPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const storyId = Number(params.id);
  const { data, isLoading, error } = useStory(storyId);
  const [showAddForm, setShowAddForm] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (showAddForm && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [showAddForm]);

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return <ErrorMessage />;
  }

  const story = data?.data;

  if (!story) {
    return (
      <div className="flex justify-center items-center min-h-[40vh]">
        <p className="text-gray-500 text-lg">Story not found</p>
      </div>
    );
  }

  const pages = story.pages ?? [];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Edit Pages</h1>
          {pages.length > 0 && (
            <p className="text-sm text-muted-foreground mt-1">
              Story: {pages[0].title}
            </p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => router.push(`/stories/${storyId}`)}
          >
            Back to Story
          </Button>
          <Button
            variant="outline"
            onClick={() => setShowAddForm(true)}
            disabled={showAddForm || pages.length >= PAGE_LIMIT}
          >
            <PlusIcon className="size-4" />
            Add Page
          </Button>
        </div>
      </div>

      <div className="space-y-8">
        {pages
          .sort((a, b) => a.order - b.order)
          .map((page) => (
            <div key={page.id}>
              <EditPageForm
                storyId={storyId}
                page={page}
                totalPages={pages.length}
              />
            </div>
          ))}

        <div ref={bottomRef}>
          {showAddForm && (
            <AddPageForm
              storyId={storyId}
              nextOrder={pages.length + 1}
              onCancel={() => setShowAddForm(false)}
            />
          )}
        </div>
      </div>
    </div>
  );
}
