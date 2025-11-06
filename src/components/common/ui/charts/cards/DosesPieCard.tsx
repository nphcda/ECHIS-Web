import React from "react";
import GenericPie from "../GenericPie";

type Props = {
  title: string;
  datainfo: {
    TT5: number;
    TT4: number;
    TT3: number;
    TT2: number;
    TT1: number;
    None: number;
  };
  labels?: string[];
};

const DosesPieCard = ({ title, datainfo, labels }: Props) => {
  const getPercentage = (value: number) => {
    const total =
      datainfo.TT5 +
      datainfo.TT4 +
      datainfo.TT3 +
      datainfo.TT2 +
      datainfo.TT1 +
      datainfo.None;
    return Math.round((value / total) * 100);
  };
  return (
    <div className="min-w-[300px] border border-[#F3F3F3] rounded-[12px] p-[21px] flex flex-col gap-[18px]">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <p className="font-[500] text-[#525050] text-left text-lg leading-[26px]">
            {title}
          </p>
        </div>
      </div>
      <GenericPie
        labels={labels}
        colors={[
          "#14A673",
          "#2FCF97",
          "#52F7BE",
          "#73FFCE",
          "#92FFD9",
          "#B1FFE3",
        ]}
        series={[
          getPercentage(datainfo.TT5),
          getPercentage(datainfo.TT4),
          getPercentage(datainfo.TT3),
          getPercentage(datainfo.TT2),
          getPercentage(datainfo.TT1),
          getPercentage(datainfo.None),
        ]}
      />
      {/* info about chart */}
      <div className="flex gap-7">
        <div className="flex gap-2 items-center">
          <div className="w-[7px] h-[7px] rounded-full bg-[#2FCF97]"></div>
          <span>TT5</span>
          <p className="text-[13px] font-medium leading-[15px] text-[#101928]">
            {datainfo.TT5.toLocaleString()}
          </p>
        </div>
        <div className="flex gap-2 items-center">
          <div className="w-[7px] h-[7px] rounded-full bg-[#B1FFE3]"></div>
          <span>TT4</span>
          <p className="text-[13px] font-medium leading-[15px] text-[#101928]">
            {datainfo.TT4.toLocaleString()}
          </p>
        </div>
        <div className="flex gap-2 items-center">
          <div className="w-[7px] h-[7px] rounded-full bg-[#B1FFE3]"></div>
          <span>TT3</span>
          <p className="text-[13px] font-medium leading-[15px] text-[#101928]">
            {datainfo.TT3.toLocaleString()}
          </p>
        </div>
        <div className="flex gap-2 items-center">
          <div className="w-[7px] h-[7px] rounded-full bg-[#B1FFE3]"></div>
          <span>TT2</span>
          <p className="text-[13px] font-medium leading-[15px] text-[#101928]">
            {datainfo.TT2.toLocaleString()}
          </p>
        </div>
        <div className="flex gap-2 items-center">
          <div className="w-[7px] h-[7px] rounded-full bg-[#B1FFE3]"></div>
          <span>TT1</span>
          <p className="text-[13px] font-medium leading-[15px] text-[#101928]">
            {datainfo.TT1.toLocaleString()}
          </p>
        </div>
        <div className="flex gap-2 items-center">
          <div className="w-[7px] h-[7px] rounded-full bg-[#B1FFE3]"></div>
          <span>None</span>
          <p className="text-[13px] font-medium leading-[15px] text-[#101928]">
            {datainfo.None.toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default DosesPieCard;
