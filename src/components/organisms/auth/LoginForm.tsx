"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

import { Button } from "@/src/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Field, FieldGroup } from "@/src/components/ui/field";
import {
  LoginFormData,
  loginSchema,
} from "@/src/services/validation/auth/login.schema";
import { NavLink } from "@/src/components/atom/NavLink";
import { FormField } from "@/src/components/molecule/FormField";
import { useLogin } from "@/src/hooks/auth/useAuth";
import { handleApiError } from "@/src/lib/utils";

export function LoginForm() {
  const { mutate: login, isPending } = useLogin();

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  function onSubmit(data: LoginFormData) {
    login(data, {
      onError: (error) => {
        handleApiError(error, form, "Login failed");
      },
    });
  }

  return (
    <Card className="w-full sm:max-w-md">
      <CardHeader>
        <CardTitle className="text-center text-4xl">Login</CardTitle>
      </CardHeader>
      <CardContent>
        <form id="login" onSubmit={form.handleSubmit(onSubmit)}>
          <FieldGroup>
            <FormField
              control={form.control}
              name="email"
              label="Email"
              type="email"
            />

            <FormField
              control={form.control}
              name="password"
              label="Password"
              type="password"
            />

            <Field orientation="horizontal" className="-my-4 text-sm">
              <NavLink href="/forgot-password">Forgot password?</NavLink>
            </Field>

            <Field orientation="horizontal">
              <Button
                type="submit"
                className="w-full"
                form="login"
                isLoading={isPending}
              >
                Login
              </Button>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal">
          <NavLink className="mx-auto" href="/register">
            Don`t have an account?
          </NavLink>
        </Field>
      </CardFooter>
    </Card>
  );
}
