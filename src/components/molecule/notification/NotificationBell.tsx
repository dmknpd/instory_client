"use client";

import { BellIcon } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/src/components/ui/dropdown-menu";
import { NotificationList } from "@/src/components/molecule/notification/NotificationList";
import { useUnreadCount } from "@/src/hooks/notification/useNotification";
import { cn } from "@/src/lib/utils";
import { Badge } from "../../ui/badge";
import { NavLink } from "../../atom/NavLink";

export function NotificationBell() {
  const { data: unreadData } = useUnreadCount();
  const unreadCount = unreadData?.data?.count ?? 0;

  const badge = unreadCount > 0 && (
    <Badge
      variant="destructive"
      className="absolute -top-1 -right-1 size-4 p-0 text-[10px] font-bold rounded-full"
    >
      {unreadCount > 99 ? "99+" : unreadCount}
    </Badge>
  );

  const icon = (
    <BellIcon className="size-5 text-muted-foreground hover:text-foreground transition-colors" />
  );

  return (
    <>
      {/* Mobile: navigate to notifications page */}
      <NavLink
        href="/notifications"
        className={cn("relative md:hidden", unreadCount > 0 && "p-1")}
        aria-label="Notifications"
      >
        {icon}
        {badge}
      </NavLink>

      {/* Desktop: dropdown with notification list */}
      <DropdownMenu>
        <DropdownMenuTrigger
          className={cn(
            "hidden md:flex relative cursor-pointer",
            unreadCount > 0 && "p-1",
          )}
          aria-label="Notifications"
        >
          {icon}
          {badge}
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="w-96 max-h-96 overflow-y-auto px-1 z-99 scrollbar"
        >
          <NotificationList limit={10} />
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
