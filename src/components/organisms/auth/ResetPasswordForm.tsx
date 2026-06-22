"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Field, FieldGroup } from "@/src/components/ui/field";

import { FormField } from "@/src/components/molecule/FormField";
import { useResetPassword } from "@/src/hooks/auth/useAuth";
import {
  ResetPasswordFormData,
  resetPasswordSchema,
} from "@/src/services/validation/auth/reset-password.schema";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

export function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const token = searchParams?.get("token");
  const { mutateAsync: resetPassword, isPending } = useResetPassword();

  const form = useForm<ResetPasswordFormData>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  function onSubmit(data: ResetPasswordFormData) {
    if (!token) return;

    resetPassword({ token, payload: data });
  }

  useEffect(() => {
    if (!token) return;
  }, [token]);

  return (
    <Card className="w-full sm:max-w-md">
      <CardHeader>
        <CardTitle className="text-center text-4xl">Change Password</CardTitle>
      </CardHeader>
      <CardContent>
        <form id="reset-password" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <FormField
              control={form.control}
              name="password"
              label="Password"
              type="password"
            />

            <FormField
              control={form.control}
              name="confirmPassword"
              label="Confirm Password"
              type="password"
            />

            <Field orientation="horizontal">
              <Button
                type="submit"
                className="w-full"
                form="reset-password"
                isLoading={isPending}
              >
                Change Password
              </Button>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
