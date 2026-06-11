import { cn } from "@/src/lib/utils";
import { NavLink } from "../../atom/link";

export function Home() {
  const colors = [
    "bg-red-200",
    "bg-blue-200",
    "bg-green-200",
    "bg-yellow-200",
    "bg-purple-200",
    "bg-pink-200",
  ];

  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {Array.from({ length: 30 }).map((_, i) => {
        const color = colors[i % colors.length];

        return (
          <li
            key={i}
            className={cn(
              "w-full h-80 grayscale-75 hover:scale-105 hover:grayscale-0 shadow-md transition-all rounded-sm overflow-hidden",
              color,
            )}
          >
            <NavLink href={`/stories/${i + 1}`}>
              <div className="w-full h-full" />
            </NavLink>
          </li>
        );
      })}
    </ul>
  );
}
