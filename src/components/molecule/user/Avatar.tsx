import { getMediaUrl } from "@/src/lib/story/utils";
import { API_BASE_URL } from "@/src/services/api/api";
import { User } from "@/src/types/User.type";

interface AvatarProps {
  user: User;
}

export const Avatar = ({ user }: AvatarProps) => {
  if (!user) return;

  const url = `${API_BASE_URL}/uploads/${user?.avatar}`;

  return (
    <div className="w-42 h-42 rounded-full shrink-0 overflow-hidden bg-gray-200">
      {user.avatar ? (
        <img
          src={url}
          alt={`${user.username}'s avatar`}
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-gray-400">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="w-16 h-16"
          >
            <path
              fillRule="evenodd"
              d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      )}
    </div>
  );
};
