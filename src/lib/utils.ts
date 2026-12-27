import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ApiError } from "@/src/services/api/api";
import {
  type FieldValues,
  type Path,
  type UseFormReturn,
} from "react-hook-form";
import toast from "react-hot-toast";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const pad2 = (value: number) => String(value).padStart(2, "0");

/** Formats a date as `dd.mm.yyyy` (or `dd.mm.yyyy, hh:mm` with `withTime`). */
export const formatDate = (date: string | number | Date, withTime = false) => {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "";

  const datePart = `${pad2(parsed.getDate())}.${pad2(parsed.getMonth() + 1)}.${parsed.getFullYear()}`;

  return withTime
    ? `${datePart}, ${pad2(parsed.getHours())}:${pad2(parsed.getMinutes())}`
    : datePart;
};

export function handleApiError<T extends FieldValues>(
  error: unknown,
  form: UseFormReturn<T> | undefined,
  fallbackMessage: string,
) {
  if (error instanceof ApiError) {
    const responseData = error.body;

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
