"use client";

import { useParams, useRouter } from "next/navigation";
import { useStory } from "@/src/hooks/useStory";
import { Loader } from "../../atom/Loader";
import { ErrorMessage } from "../../atom/ErrorMessage";
import { Button } from "../../ui/button";
import { EditPageForm } from "../../organisms/story/EditPageForm";

export function EditStoryPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const storyId = Number(params.id);
  const { data, isLoading, error } = useStory(storyId);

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

  if (pages.length === 0) {
    return (
      <div className="flex justify-center items-center min-h-[40vh]">
        <p className="text-gray-500 text-lg">This story has no pages.</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Edit Pages</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Story: {pages[0].title}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            onClick={() => router.push(`/stories/${storyId}`)}
          >
            Back to Story
          </Button>
        </div>
      </div>

      <div className="space-y-8">
        {pages
          .sort((a, b) => a.order - b.order)
          .map((page) => (
            <div key={page.id}>
              <EditPageForm storyId={storyId} page={page} totalPages={pages.length} />
            </div>
          ))}
      </div>
    </div>
  );
}
