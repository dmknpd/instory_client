import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { isAxiosError } from "axios";
import {
  type FieldValues,
  type Path,
  type UseFormReturn,
} from "react-hook-form";
import toast from "react-hot-toast";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatDate = (date: string | number | Date, locale?: string) => {
  return new Date(date).toLocaleDateString(locale, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export function handleApiError<T extends FieldValues>(
  error: unknown,
  form: UseFormReturn<T> | undefined,
  fallbackMessage: string,
) {
  if (isAxiosError(error) && error.response?.data) {
    const responseData = error.response.data as {
      message: string;
      errors?: Record<string, string>;
    };

    if (responseData.errors && form) {
      Object.entries(responseData.errors).forEach(([field, message]) => {
        form.setError(field as Path<T>, { message });
      });
    } else if (responseData.message) {
      toast.error(responseData.message);
    }
  } else {
    toast.error(fallbackMessage);
  }
}
