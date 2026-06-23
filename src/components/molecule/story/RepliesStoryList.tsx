import { RelatedStoryPreview } from "@/src/components/molecule/story/RelatedStoryPreview";
import { NavLink } from "@/src/components/atom/NavLink";
import { Story } from "@/src/types/Story.type";

interface RepliesStoryListProps {
  storyChildren?: Story[] | null;
  isLoading: boolean;
}

export const RepliesStoryList = ({
  storyChildren,
  isLoading,
}: RepliesStoryListProps) => {
  if (!storyChildren) return;

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-semibold">
        Replies ({storyChildren.length})
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {storyChildren.map((child) => (
          <li key={child.id}>
            <NavLink
              key={child.id}
              href={`/stories/${child.id}`}
              className="hover:no-underline"
            >
              <RelatedStoryPreview
                story={child}
                isLoading={isLoading}
                className="hover:border-primary/20 px-6"
              />
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
};
