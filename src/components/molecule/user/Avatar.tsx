import { User } from "@/src/types/User.type";

const CLOUDFRONT_URL =
  process.env.NEXT_PUBLIC_CLOUDFRONT_URL || "http://localhost:3000/uploads";

interface AvatarProps {
  user: User;
  size?: number;
}

export const Avatar = ({ user, size = 42 }: AvatarProps) => {
  if (!user) return;

  const url = `${CLOUDFRONT_URL}/${user?.avatar}`;

  return (
    <div
      className={`size-${size} rounded-full shrink-0 overflow-hidden bg-gray-200`}
    >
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
            style={{ width: size * 2, height: size * 2 }}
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
