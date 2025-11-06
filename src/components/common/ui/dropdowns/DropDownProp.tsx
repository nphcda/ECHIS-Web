import React from "react";

interface DropdownProps {
  label: string;
  options: string[];
}
const Dropdown: React.FC<DropdownProps> = ({ label, options }) => {
  return (
    <div className="flex flex-col">
      <label className="text-primary font-poppins font-semibold">{label}</label>
      <select className="p-2 border rounded w-56">
        {options.map((option, index) => (
          <option key={index} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Dropdown;
