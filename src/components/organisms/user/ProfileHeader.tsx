"use client";

import { User } from "@/src/types/Uers.type";

interface ProfileHeaderProps {
  user: User;
}

export function ProfileHeader({ user }: ProfileHeaderProps) {
  return (
    <div className="flex gap-8">
      <div className="rounded-full shrink-0 overflow-hidden">
        <div className="w-42 h-42 bg-gray-300" />
      </div>
      <div className="flex flex-col gap-4 max-w-3/4">
        <h1 className="font-bold text-7xl">{user?.username}</h1>
        <div className="flex gap-4 text-4xl">
          <div>232 stories</div>
          <div>456 comments</div>
        </div>
      </div>
    </div>
  );
}
