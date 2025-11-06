import React from "react";
import GenericPie from "../GenericPie";

type Props = {
  title: string;
  option1?: string;
  option2?: string;
  datainfo: {
    optionA: number;
    optionB: number;
  };
  labels?: string[];
};

const PieCard = ({ title, option1, option2, datainfo, labels }: Props) => {
  const getPercentage = (value: number) => {
    const total = datainfo.optionA + datainfo.optionB;
    return Math.round((value / total) * 100);
  };
  return (
    <div className="min-w-[300px] font-poppins border border-[#F3F3F3] rounded-[12px] p-[21px] flex flex-col gap-[18px]">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <p className="font-[500] text-[#525050] text-left text-lg leading-[26px]">
            {title}
          </p>
        </div>
      </div>
      <GenericPie
        labels={labels}
        colors={["#14A673", "#D1FF60"]}
        series={[
          getPercentage(datainfo.optionA),
          getPercentage(datainfo.optionB),
        ]}
      />
      {/* info about chart */}
      <div className="flex gap-7">
        <div className="flex gap-2 items-center">
          <div className="w-[7px] h-[7px] rounded-full bg-[#2FCF97]"></div>
          <span>{option1}</span>
          <p className="text-[13px] font-medium leading-[15px] text-[#101928]">
            {datainfo.optionA.toLocaleString()}
          </p>
        </div>
        <div className="flex gap-2 items-center">
          <div className="w-[7px] h-[7px] rounded-full bg-[#B1FFE3]"></div>
          <span>{option2}</span>
          <p className="text-[13px] font-medium leading-[15px] text-[#101928]">
            {datainfo.optionB.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PieCard;
