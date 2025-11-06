import React from "react";
import { FieldError, FieldErrorsImpl, Merge } from "react-hook-form";

interface FormErrorProps {
  error?: FieldError | Merge<FieldError, FieldErrorsImpl<any>>;
}

export const FormError: React.FC<FormErrorProps> = ({ error }) => {
  if (!error) return null;

  const message =
    typeof error === "object" && "message" in error && error.message
      ? error.message
      : "_errors" in error && Array.isArray(error._errors)
      ? error._errors[0]
      : null;

  if (!message) return null;

  return (
    <span className="text-red-500 text-xs mt-1 w-[380px] text-left">
      {message}
    </span>
  );
};
