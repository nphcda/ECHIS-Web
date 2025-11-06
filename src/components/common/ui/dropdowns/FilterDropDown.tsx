import React from "react";
import { IoIosArrowDown } from "react-icons/io";

interface FilterDropdownProps {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

export const FilterDropdown = ({
  label,
  value,
  options,
  onChange,
}: FilterDropdownProps) => {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm text-primary text-left font-poppins">
        {label}
      </label>
      <div className="relative w-[200px]">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="rounded-md text-sm text-[#899197] border border-gray-300 p-2 pr-10 appearance-none outline-primary w-full h-[53px] bg-white"
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <IoIosArrowDown className="w-4 h-4 text-gray-500 absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
      </div>
    </div>
  );
};
