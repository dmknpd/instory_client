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
import { useRequestPasswordReset } from "@/src/hooks/auth/useAuth";
import {
  ForgotPasswordFormData,
  forgotPasswordSchema,
} from "@/src/services/validation/auth/forgot-password.schema";

export function ForgotPasswordForm() {
  const { mutate: requestPasswordReset, isPending } = useRequestPasswordReset();

  const form = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  function onSubmit(data: ForgotPasswordFormData) {
    requestPasswordReset(data);
    form.reset();
  }

  return (
    <Card className="w-full sm:max-w-md">
      <CardHeader className="space-y-2">
        <CardTitle className="text-center text-4xl">Forgot Password?</CardTitle>
        <p className="text-center text-sm text-muted-foreground -mb-2">
          No worries, we&apos;ll send you an email with instructions to reset
          your password.
        </p>
      </CardHeader>
      <CardContent>
        <form id="forgot-password" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <FormField
              control={form.control}
              name="email"
              label="Email"
              type="email"
            />

            <Field orientation="horizontal">
              <Button
                type="submit"
                className="w-full"
                form="forgot-password"
                isLoading={isPending}
              >
                Reset Password
              </Button>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
