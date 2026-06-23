"use client";

import { NavLink } from "@/src/components/atom/NavLink";
import { LogoutButton } from "@/src/components/atom/LogoutButton";
import { useMe } from "@/src/hooks/auth/useAuth";

export function Header() {
  const { user } = useMe();
  return (
    <header className="text-white p-4 shadow-md sticky top-0 z-10 bg-background border-b-2 border-border flex items-center justify-between">
      <NavLink href="/" className="text-2xl font-bold hover:no-underline">
        <h1 className="text-2xl font-bold uppercase">Instory</h1>
      </NavLink>

      <div className="flex items-center gap-2">
        <div className="mr-4">
          {user && (
            <NavLink href="/users/me" className="font-bold">
              {user.username}
            </NavLink>
          )}
        </div>
        <NavLink href="/stories/create" asButton variant="default">
          Create Story
        </NavLink>
        <LogoutButton />
      </div>
    </header>
  );
}
