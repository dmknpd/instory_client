import type { Story } from "@/src/types/Story.type";
import { StoryListItem } from "@/src/components/organisms/story/StoryListItem";

interface StoryListProps {
  stories: Story[];
}

export function StoryList({ stories }: StoryListProps) {
  if (!stories.length) {
    return (
      <div className="flex justify-center items-center min-h-[40vh]">
        <p className="text-gray-500">No stories yet.</p>
      </div>
    );
  }

  return (
    <ul className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4">
      {stories.map((story) => (
        <StoryListItem key={story.id} story={story} />
      ))}
    </ul>
  );
}
