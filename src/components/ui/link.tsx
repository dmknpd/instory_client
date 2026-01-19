import Link from "next/link";
import { ReactNode } from "react";

import { cn } from "@/src/lib/utils";

interface NavLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

export const NavLink = ({ href, children, className }: NavLinkProps) => {
  return (
    <Link href={href} className={cn("hover:underline", className)}>
      {children}
    </Link>
  );
};
