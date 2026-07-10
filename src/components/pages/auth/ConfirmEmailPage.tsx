"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useConfirmEmail } from "@/src/hooks/auth/useAuth";
import { ApiError } from "@/src/services/api/api";
import { Spinner } from "@/src/components/ui/spinner";
import { NavLink } from "@/src/components/atom/NavLink";

export default function ConfirmEmailPage() {
  const searchParams = useSearchParams();
  const token = searchParams?.get("token");

  const [message, setMessage] = useState<string>("");

  const { mutateAsync: confirmEmail, isPending } = useConfirmEmail();

  useEffect(() => {
    if (!token) return;
    const confirm = async () => {
      try {
        const response = await confirmEmail(token);
        setMessage(response.message);
      } catch (error) {
        if (error instanceof ApiError) {
          setMessage(
            error.body.message ?? "Failed to confirm email.",
          );
        } else {
          setMessage("Failed to confirm email.");
        }
      }
    };

    confirm();
  }, [token]);

  return (
    <main className="flex-1 flex items-center justify-center p-4">
      {isPending ? (
        <Spinner className="size-16" />
      ) : (
        <NavLink className="text-4xl font-bold" href="/login">
          {message}
        </NavLink>
      )}
    </main>
  );
}
