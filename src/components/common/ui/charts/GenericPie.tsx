import React, { useEffect, useState } from "react";
import ReactApexChart from "react-apexcharts";
import { PieChartProps } from "./types";

const GenericPie = ({ title, series, colors, data, labels }: PieChartProps) => {
  return (
    <>
      <div className="flex flex-1 flex-col w-full content-between justify-center items-center pl-[3.5px] py-2 gap-2 rounded-[15px] min-h-[300px] ">
        {series[0] < 1 && series[1] < 1 ? (
          <p className="text-primary font-500 text-[20px]">No Data</p>
        ) : (
          <ReactApexChart
            options={{
              labels: labels,
              colors,
              legend: { show: true },
              dataLabels: {
                enabled: true,
                textAnchor: "middle",
                offsetX: 0,
                offsetY: 0,

                style: {
                  fontSize: "12px",
                  fontWeight: "bold",
                  fontFamily: "Inter, serif",
                  colors: ["#fff"],
                },
              },
            }}
            series={series}
            type="pie"
            width="300px"
            height="300px"
          />
        )}
      </div>
    </>
  );
};

export default GenericPie;
