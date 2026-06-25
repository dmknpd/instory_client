"use client";

import { useCallback, useEffect } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { CreateStoryForm } from "@/src/components/organisms/story/CreateStoryForm";
import { RelatedStoryPreview } from "@/src/components/molecule/story/RelatedStoryPreview";
import { useStory } from "@/src/hooks/story/useStory";
import { Button } from "@/src/components/ui/button";
import { X } from "lucide-react";

export function CreateStoryPage() {
  const router = useRouter();
  const pathname = usePathname();

  const searchParams = useSearchParams();
  const parentIdParam = searchParams?.get("parentId");
  const parentIdNum = Number(parentIdParam);
  const parentId =
    parentIdParam && !isNaN(parentIdNum) ? parentIdNum : undefined;

  const { data: parentStoryData, isLoading: isParentLoading } =
    useStory(parentId);

  const parentStory = parentStoryData?.data;

  const handleClearParent = useCallback(() => {
    router.replace(pathname);
  }, [router, pathname]);

  useEffect(() => {
    if (parentIdParam && isNaN(parentIdNum)) {
      handleClearParent();
    }
  }, [parentIdParam, parentIdNum, router, pathname, handleClearParent]);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">
          {parentId ? "Create Reply" : "Create Story"}
        </h1>
        <Button onClick={() => router.back()} variant="outline">
          Back
        </Button>
      </div>

      <div className="space-y-6">
        <RelatedStoryPreview story={parentStory} isLoading={isParentLoading}>
          <Button
            onClick={handleClearParent}
            variant="destructive"
            aria-label="Remove parent reference"
          >
            <X className="size-4" />
          </Button>
        </RelatedStoryPreview>

        <CreateStoryForm parentId={parentId} />
      </div>
    </div>
  );
}
