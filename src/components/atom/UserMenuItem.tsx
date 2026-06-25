"use client";

import Link from "next/link";
import { ReactNode } from "react";

import { DropdownMenuItem } from "@/src/components/ui/dropdown-menu";

interface UserMenuItemProps {
  href: string;
  icon: ReactNode;
  children: ReactNode;
}

export function UserMenuItem({ href, icon, children }: UserMenuItemProps) {
  return (
    <DropdownMenuItem asChild className="cursor-pointer">
      <Link href={href}>
        {icon}
        {children}
      </Link>
    </DropdownMenuItem>
  );
}
