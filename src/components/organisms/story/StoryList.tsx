import type { Story } from "@/src/types/Story.type";
import { StoryListItem } from "./StoryListItem";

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
    <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {stories.map((story) => (
        <StoryListItem key={story.id} story={story} />
      ))}
    </ul>
  );
}
