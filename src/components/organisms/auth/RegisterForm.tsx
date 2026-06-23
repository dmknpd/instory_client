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
import { NavLink } from "@/src/components/atom/NavLink";
import { FormField } from "@/src/components/molecule/FormField";
import { useRegister } from "@/src/hooks/auth/useAuth";
import {
  RegisterFormData,
  registerSchema,
} from "@/src/services/validation/auth/register.schema";
import { handleApiError } from "@/src/lib/utils";

export function RegisterForm() {
  const { mutate: register, isPending } = useRegister();

  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  function onSubmit(data: RegisterFormData) {
    register(data, {
      onSuccess: () => {
        form.reset();
      },
      onError: (error) => {
        handleApiError(error, form, "Registration failed");
      },
    });
  }

  return (
    <Card className="w-full sm:max-w-md">
      <CardHeader>
        <CardTitle className="text-center text-4xl">Register</CardTitle>
      </CardHeader>
      <CardContent>
        <form id="register" onSubmit={form.handleSubmit(onSubmit)}>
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
                form="register"
                isLoading={isPending}
              >
                Register
              </Button>
            </Field>
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal">
          <NavLink className="mx-auto" href="/login">
            Already have an account?
          </NavLink>
        </Field>
      </CardFooter>
    </Card>
  );
}
