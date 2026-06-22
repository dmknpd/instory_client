"use client";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

import { Field, FieldError, FieldLabel } from "@/src/components/ui/field";
import { Textarea } from "@/src/components/ui/textarea";

type FormTextareaProps<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  label?: string;
  placeholder?: string;
  rows?: number;
  className?: string;
  autoFocus?: boolean;
  onKeyDown?: React.KeyboardEventHandler<HTMLTextAreaElement>;
};

export function FormTextarea<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  rows = 3,
  className,
  autoFocus,
  onKeyDown,
}: FormTextareaProps<T>) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field
          data-invalid={fieldState.invalid}
          className={className}
        >
          {label && <FieldLabel htmlFor={name}>{label}</FieldLabel>}

          <Textarea
            {...field}
            id={name}
            placeholder={placeholder}
            rows={rows}
            autoFocus={autoFocus}
            aria-invalid={fieldState.invalid}
            onKeyDown={onKeyDown}
          />

          {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
        </Field>
      )}
    />
  );
}
