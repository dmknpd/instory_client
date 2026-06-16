import { NavLink } from "../../atom/Link";
import type { Story } from "@/src/types/Story.type";
import { getMediaUrl } from "@/src/lib/story/utils";

interface StoryListItemProps {
  story: Story;
}

export function StoryListItem({ story }: StoryListItemProps) {
  const firstPage = story.pages[0];
  const imageUrl = getMediaUrl(firstPage?.media);

  return (
    <li className="mb-4 break-inside-avoid inline-block w-full group grayscale-50 hover:scale-105 hover:grayscale-0 shadow-md transition-all rounded-sm overflow-hidden relative">
      <NavLink href={`/stories/${story.id}`} className="block w-full h-full">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={firstPage?.title ?? "Story image"}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gray-800 flex items-center justify-center">
            <span className="text-gray-400">No image</span>
          </div>
        )}

        <div className="absolute bottom-0 left-0 right-0 p-4 bg-linear-to-t from-black/70 to-transparent">
          <h3 className="text-white font-semibold truncate">
            {firstPage?.title ?? "Untitled"}
          </h3>
          <p className="text-sm text-gray-300 truncate">
            {story.pages[0].description}
          </p>
          <p className="text-sm text-gray-300 truncate">
            by {story.author.username}
          </p>
        </div>
      </NavLink>
    </li>
  );
}
