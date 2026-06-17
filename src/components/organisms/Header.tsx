"use client";

import Link from "next/link";
import { NavLink } from "../atom/Link";
import { Button } from "../ui/button";
import { LogoutButton } from "../atom/LogoutButton";
import { useMe } from "@/src/hooks/useAuth";

export function Header() {
  const { user } = useMe();
  return (
    <header className="text-white p-4 shadow-md sticky top-0 z-10 bg-background border-b-2 border-border flex items-center justify-between">
      <NavLink href="/" className="text-2xl font-bold hover:no-underline">
        <h1 className="text-2xl font-bold uppercase">Instory</h1>
      </NavLink>

      <div className="flex items-center gap-4">
        {user && <span className="font-bold">{user.username}</span>}
        <NavLink href="/stories/create" asButton variant="default">
          Create Story
        </NavLink>
        <LogoutButton />
      </div>
    </header>
  );
}
