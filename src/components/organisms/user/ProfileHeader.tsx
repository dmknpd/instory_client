"use client";

import { User } from "@/src/types/User.type";
import { EditableAvatar } from "@/src/components/molecule/user/EditableAvatar";
import { Avatar } from "@/src/components/molecule/user/Avatar";
import { MessageSquare, ScrollText } from "lucide-react";

interface ProfileHeaderProps {
  user: User;
  isOwnProfile: boolean;
}

export function ProfileHeader({ user, isOwnProfile }: ProfileHeaderProps) {
  return (
    <div className="flex gap-8">
      {isOwnProfile ? <EditableAvatar user={user} /> : <Avatar user={user} />}
      <div className="flex flex-col gap-4 max-w-3/4">
        <h1 className="font-bold text-7xl">{user?.username}</h1>
        <div className="flex gap-6 text-4xl">
          <div className="flex items-center gap-2">
            <ScrollText size={32} />
            <span>{user.storiesCount} stories</span>
          </div>

          <div className="flex items-center gap-2">
            <MessageSquare size={32} />
            <span>{user.commentsCount} comments</span>
          </div>
        </div>
      </div>
    </div>
  );
}
