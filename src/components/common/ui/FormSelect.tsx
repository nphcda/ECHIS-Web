import React from "react";
import { FieldError } from "react-hook-form";
import { MdKeyboardArrowDown } from "react-icons/md";
import { FormError } from "./FormError";

type Option = string | { name: string };

interface FormSelectProps {
  label: string;
  options: Option[];
  field: any;
  error?: FieldError;
}

export const FormSelect: React.FC<FormSelectProps> = ({
  label,
  options,
  field,
  error,
}) => (
  <div className="flex flex-col min-w-[380px]">
    <label className="">
      {label} <span className="text-red-500">*</span>
    </label>
    <select
      {...field}
      className="rounded-md border border-gray-300 p-2 h-[53px] text-sm "
    >
      <option value="">Select {label}</option>
      {options.map((opt, idx) => {
        const value = typeof opt === "string" ? opt : opt.name;
        return (
          <option key={idx} value={value}>
            {value}
          </option>
        );
      })}
    </select>

    {error && <FormError error={error} />}
  </div>
);
