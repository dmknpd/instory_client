import { buildPublicUrl } from "@/src/lib/story/utils";
import { User } from "@/src/types/User.type";
import Image from "next/image";

interface AvatarProps {
  user: User;
  size?: number;
}

export const Avatar = ({ user, size = 168 }: AvatarProps) => {
  if (!user) return;

  const url = buildPublicUrl(user.avatar);

  return (
    <div
      style={{ width: size, height: size }}
      className={`size-${size} relative rounded-full shrink-0 overflow-hidden bg-gray-200`}
    >
      {url ? (
        <Image
          src={url}
          alt={`${user.username}'s avatar`}
          fill
          className="w-full h-full object-cover"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-gray-400">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            style={{ width: size * 0.6, height: size * 0.6 }}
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
