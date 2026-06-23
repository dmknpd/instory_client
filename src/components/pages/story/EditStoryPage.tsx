"use client";

import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import { useAuthorGuard } from "@/src/hooks/useAuthorGuard";
import { Loader } from "@/src/components/atom/Loader";
import { ErrorMessage } from "@/src/components/atom/ErrorMessage";
import { Button } from "@/src/components/ui/button";
import { EditPageForm } from "@/src/components/organisms/story/EditPageForm";
import { AddPageForm } from "@/src/components/organisms/story/AddPageForm";
import { PlusIcon } from "lucide-react";
import { NavLink } from "@/src/components/atom/NavLink";

const PAGE_LIMIT = 7;

export function EditStoryPage() {
  const params = useParams<{ id: string }>();
  const storyId = Number(params.id);
  const { isAuthor, isLoading, story, error } = useAuthorGuard(storyId);
  const [showAddForm, setShowAddForm] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (showAddForm && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [showAddForm]);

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
          <NavLink href={`/stories/${storyId}`} asButton>
            Back to Story
          </NavLink>

          <Button
            variant="outline"
            size="sm"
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
