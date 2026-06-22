"use client";

import { LogOut } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { useLogout } from "@/src/hooks/auth/useAuth";

export function LogoutButton() {
  const { mutate: logout, isPending } = useLogout();

  return (
    <Button variant="secondary" onClick={() => logout()} isLoading={isPending}>
      Logout
      <LogOut />
    </Button>
  );
}
