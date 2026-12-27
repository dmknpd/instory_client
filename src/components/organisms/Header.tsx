"use client";

import { NavLink } from "@/src/components/atom/NavLink";
import { LogoutButton } from "@/src/components/atom/LogoutButton";
import { UserMenu } from "@/src/components/molecule/UserMenu";
import { MobileMenu } from "@/src/components/molecule/MobileMenu";
import { NotificationBell } from "@/src/components/molecule/notification/NotificationBell";
import { useMe } from "@/src/hooks/auth/useAuth";

export function Header() {
  const { user } = useMe();
  return (
    <header className="text-white p-4 shadow-md sticky top-0 z-10 bg-background border-b-2 border-border flex items-center justify-between">
      <NavLink href="/" className="text-2xl font-bold hover:no-underline">
        <h1 className="text-2xl font-bold uppercase">Instory</h1>
      </NavLink>

      <div className="flex items-center gap-4">
        <NotificationBell />
        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-4">
          {user && <UserMenu user={user} />}
          <div className="space-x-2">
            <NavLink href="/stories/create" asButton variant="default">
              Create Story
            </NavLink>
            <LogoutButton />
          </div>
        </div>
        {/* Mobile navigation */}
        <MobileMenu user={user} />
      </div>
    </header>
  );
}
