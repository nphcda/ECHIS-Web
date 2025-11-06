import React from "react";
import Barchart from "../BarChart";

type Props = {
  title: string;
  data: number[];
  categories: any[];
  name: string;
};

const BarCard = ({ title, data, categories, name }: Props) => {
  return (
    <div className="min-w-[500px] border border-[#F3F3F3] rounded-[12px] p-[21px] flex flex-col gap-[18px]">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <p className="font-[500] text-[#525050] text-left text-lg leading-[26px]">
            {title}
          </p>
        </div>
      </div>
      <Barchart data={data} categories={categories} name={name} />
    </div>
  );
};

export default BarCard;
