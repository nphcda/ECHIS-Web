import React from "react";
import { FieldError, UseFormRegisterReturn } from "react-hook-form";
import { FormError } from "./FormError";

interface FormInputProps {
  label: string;
  type?: string;
  field: UseFormRegisterReturn | any; // Accept `Controller`'s `field`
  error?: FieldError;
}

export const FormInput: React.FC<FormInputProps> = ({
  label,
  type = "text",
  field,
  error,
}) => (
  <div className="flex flex-col flex-1 min-w-[380px]">
    <label className="">
      {label} <span className="text-red-500">*</span>
    </label>
    <input
      {...field}
      type={type}
      className="rounded-md border border-gray-300 p-2 h-[53px] text-sm"
    />
    {error && <FormError error={error} />}
  </div>
);
