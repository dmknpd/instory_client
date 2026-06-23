import { Story } from "@/src/types/Story.type";
import { NavLink } from "@/src/components/atom/NavLink";

interface ParentStoryLinkProps {
  parent?: Story | null;
}

export const ParentStoryLink = ({ parent }: ParentStoryLinkProps) => {
  if (!parent) return;

  return (
    <div className="text-sm text-muted-foreground bg-muted/50 rounded-lg px-4 py-3">
      Reply to{" "}
      <NavLink
        href={`/stories/${parent.id}`}
        className="font-medium text-foreground hover:text-primary"
      >
        {parent.pages?.[0]?.title ?? "Untitled story"}
      </NavLink>
      <span className="mx-1.5">&middot;</span>
      by {parent.author?.username ?? "Unknown"}
    </div>
  );
};
