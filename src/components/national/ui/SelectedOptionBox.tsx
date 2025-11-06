import React from "react";
import Close from "@/assets/icons/close.svg?react";

type Props = {
  label: string;
  handleDeselect: () => void;
};

const SelectedOptionBox = ({ label, handleDeselect }: Props) => {
  return (
    <div className="bg-[#EEFFF9] rounded-[5px] p-[10px] flex items-center gap-[10px]">
      <label className="text-[#027D52] text-sm">{label}</label>
      <Close onClick={handleDeselect} />
    </div>
  );
};

export default SelectedOptionBox;
