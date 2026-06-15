"use client";

import { LogOut } from "lucide-react";
import { Button } from "../ui/button";
import { useLogout } from "@/src/hooks/useAuth";

export function LogoutButton() {
  const { mutate: logout, isPending } = useLogout();

  return (
    <Button
      variant="secondary"
      onClick={() => logout()}
      isLoading={isPending}
    >
      Logout
      <LogOut />
    </Button>
  );
}
