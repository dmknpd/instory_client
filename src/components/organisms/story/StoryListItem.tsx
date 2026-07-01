import { Heart } from "lucide-react";
import { NavLink } from "@/src/components/atom/NavLink";
import type { Story } from "@/src/types/Story.type";
import { buildPublicUrl } from "@/src/lib/story/utils";

interface StoryListItemProps {
  story: Story;
}

export function StoryListItem({ story }: StoryListItemProps) {
  const firstPage = story.pages[0];
  const imageUrl = buildPublicUrl(firstPage?.media.thumbnail);

  return (
    <li className="mb-4 break-inside-avoid inline-block w-full group lg:grayscale-50 lg:hover:scale-105 lg:hover:grayscale-0 shadow-md transition-all rounded-sm overflow-hidden relative">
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
            {firstPage?.description}
          </p>
          {!story.isDraft && story.likeCount > 0 && (
            <div className="flex items-center gap-1 mt-1 text-xs">
              <span>{story.likeCount}</span>
              <Heart className="size-3" />
            </div>
          )}
        </div>
      </NavLink>
    </li>
  );
}
