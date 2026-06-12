import { NavLink } from "../../atom/Link";
import type { Media, Story } from "@/src/types/Story.type";
import { API_BASE_URL } from "../../../services/api/api";

interface StoryListItemProps {
  story: Story;
}

function getMediaUrl(media: Media | undefined): string | null {
  if (!media?.path) return null;
  return `${API_BASE_URL}/uploads/${media.path}`;
}

export function StoryListItem({ story }: StoryListItemProps) {
  const firstPage = story.pages[0];
  const imageUrl = getMediaUrl(firstPage?.media);

  return (
    <li className="group w-full h-80 grayscale-75 hover:scale-105 hover:grayscale-0 shadow-md transition-all rounded-sm overflow-hidden relative">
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

        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent">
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
