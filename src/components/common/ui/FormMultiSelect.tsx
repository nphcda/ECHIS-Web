import SelectedOptionBox from "@/components/national/ui/SelectedOptionBox";
import React from "react";
import { FieldError } from "react-hook-form";

type Option = string | { name: string };

interface MultiSelectDropdownProps {
  label: string;
  field: {
    value?: string[];
    onChange: (value: string[]) => void;
  };
  options: Option[];
  error?: FieldError;
}

export const FormMultiSelect: React.FC<MultiSelectDropdownProps> = ({
  label,
  field,
  options,
  error,
}) => {
  const selectedValues = field.value ?? [];

  const handleSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = e.target.value;
    if (!selected) return;

    if (!selectedValues.includes(selected)) {
      field.onChange([...selectedValues, selected]);
    }

    e.target.value = "";
  };

  const handleDeselect = (item: string) => {
    const updated = selectedValues.filter((val) => val !== item);
    field.onChange(updated);
  };

  return (
    <div className="flex flex-col min-w-[380px]">
      <label className="">
        {label} <span className="text-red-500">*</span>
      </label>
      <div className="flex flex-col flex-1">
        <select
          className="rounded-md border border-gray-300 p-2 h-[53px] text-sm"
          onChange={handleSelect}
          defaultValue=""
        >
          <option value="" disabled>
            Select {label.toLowerCase()}
          </option>
          {options.map((opt, index) => {
            const value = typeof opt === "string" ? opt : opt.name;
            return (
              <option key={index} value={value}>
                {value}
              </option>
            );
          })}
        </select>

        {error && (
          <p className="text-red-500 text-xs mt-1">
            {error.message?.toString()}
          </p>
        )}
      </div>
      {selectedValues.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {selectedValues.map((val, idx) => (
            <SelectedOptionBox
              key={idx}
              label={val}
              handleDeselect={() => handleDeselect(val)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
