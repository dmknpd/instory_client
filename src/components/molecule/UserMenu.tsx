"use client";

import { HeartIcon, FileTextIcon, UserIcon } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";
import { UserMenuItem } from "@/src/components/atom/UserMenuItem";
import type { User } from "@/src/types/User.type";

interface UserMenuProps {
  user: User;
}

export function UserMenu({ user }: UserMenuProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="font-bold hover:underline cursor-pointer">
        {user.username}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <UserMenuItem href="/users/me" icon={<UserIcon />}>
          Profile
        </UserMenuItem>
        <UserMenuItem href="/stories/drafts" icon={<FileTextIcon />}>
          Drafts
        </UserMenuItem>
        <UserMenuItem href="/stories/liked" icon={<HeartIcon />}>
          Liked
        </UserMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
