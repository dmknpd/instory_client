"use client";

import { useParams } from "next/navigation";
import { useAuthorGuard } from "@/src/hooks/useAuthorGuard";
import { Loader } from "@/src/components/atom/Loader";
import { ErrorMessage } from "@/src/components/atom/ErrorMessage";
import { EditStoryForm } from "@/src/components/organisms/story/EditStoryForm";
import { NavLink } from "@/src/components/atom/NavLink";

export function EditStoryPage() {
  const params = useParams<{ id: string }>();
  const storyId = Number(params.id);
  const { isAuthor, isLoading, story, error } = useAuthorGuard(storyId);

  if (isLoading || !isAuthor) {
    return <Loader />;
  }

  if (error) {
    return <ErrorMessage />;
  }

  if (!story) {
    return (
      <div className="flex justify-center items-center min-h-[40vh]">
        <p className="text-gray-500 text-lg">Story not found</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Edit Pages</h1>
        <NavLink href={`/stories/${storyId}`} asButton>
          Back to Story
        </NavLink>
      </div>

      <EditStoryForm story={story} />
    </div>
  );
}
