"use client";

import { ResetPasswordForm } from "../../organisms/auth/ResetPasswordForm";
import { useSearchParams } from "next/navigation";
import { useValidateResetToken } from "@/src/hooks/useAuth";
import { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Spinner } from "../../ui/spinner";
import { NavLink } from "../../atom/link";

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
        if (axios.isAxiosError(error)) {
          setMessage(
            error.response?.data?.message ?? "Failed to confirm email.",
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
