import Link from "next/link";
import { ReactNode } from "react";

import { cn } from "@/src/lib/utils";
import { Button, ButtonVariant } from "@/src/components/ui/button";

interface NavLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  asButton?: boolean;
  variant?: ButtonVariant;
}

export const NavLink = ({
  href,
  children,
  className,
  asButton,
  variant = "outline",
}: NavLinkProps) => {
  if (asButton) {
    return (
      <Button asChild variant={variant} size="sm">
        <Link href={href} className={cn(className)}>
          {children}
        </Link>
      </Button>
    );
  }

  return (
    <Link href={href} className={cn("hover:underline", className)}>
      {children}
    </Link>
  );
};
