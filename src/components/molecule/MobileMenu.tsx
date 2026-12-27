"use client";

import {
  FileTextIcon,
  HeartIcon,
  LogOut,
  MenuIcon,
  PlusIcon,
  UserIcon,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";
import { UserMenuItem } from "@/src/components/atom/UserMenuItem";
import { useLogout } from "@/src/hooks/auth/useAuth";
import type { User } from "@/src/types/User.type";

interface MobileMenuProps {
  user?: User | null;
}

export function MobileMenu({ user }: MobileMenuProps) {
  const { mutate: logout, isPending } = useLogout();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="md:hidden inline-flex items-center justify-center size-9 rounded-md hover:bg-accent cursor-pointer transition-colors"
        aria-label="Open menu"
      >
        <MenuIcon className="size-5" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        {user && (
          <>
            <DropdownMenuLabel className="truncate">
              {user.username}
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <UserMenuItem href="/users/me" icon={<UserIcon />}>
              Profile
            </UserMenuItem>
            <UserMenuItem href="/stories/drafts" icon={<FileTextIcon />}>
              Drafts
            </UserMenuItem>
            <UserMenuItem href="/stories/liked" icon={<HeartIcon />}>
              Liked
            </UserMenuItem>
            <DropdownMenuSeparator />
          </>
        )}
        <UserMenuItem href="/stories/create" icon={<PlusIcon />}>
          Create Story
        </UserMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          variant="destructive"
          disabled={isPending}
          className="cursor-pointer"
          onSelect={(event) => {
            event.preventDefault();
            logout();
          }}
        >
          <LogOut />
          Logout
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
