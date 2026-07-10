"use client";

import { ResetPasswordForm } from "@/src/components/organisms/auth/ResetPasswordForm";
import { useSearchParams } from "next/navigation";
import { useValidateResetToken } from "@/src/hooks/auth/useAuth";
import { useEffect, useState } from "react";
import { ApiError } from "@/src/services/api/api";
import toast from "react-hot-toast";
import { Spinner } from "@/src/components/ui/spinner";
import { NavLink } from "@/src/components/atom/NavLink";

export default function ResetPasswordPage() {
  const searchParams = useSearchParams();
  const token = searchParams?.get("token");

  const { mutateAsync: validateToken, isPending } = useValidateResetToken();

  const [isValid, setIsValid] = useState(false);
  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    if (!token) {
      toast.error("Missing token");
      return;
    }

    const validate = async () => {
      try {
        await validateToken(token);
        setIsValid(true);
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

    validate();
  }, [token]);

  if (isPending)
    return (
      <main className="flex-1 flex items-center justify-center">
        <Spinner className="size-16" />
      </main>
    );

  return (
    <main className="flex-1 flex items-center justify-center">
      {!isValid ? (
        <NavLink className="text-4xl font-bold" href="/login">
          {message}
        </NavLink>
      ) : (
        <ResetPasswordForm />
      )}
    </main>
  );
}
