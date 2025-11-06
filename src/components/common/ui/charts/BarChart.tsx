import React, { useState } from "react";
import ReactApexChart from "react-apexcharts";
import dayjs from "dayjs";
import quarterOfYear from "dayjs/plugin/quarterOfYear";

dayjs.extend(quarterOfYear);
type Props = {
  data: number[];
  categories: any[];
  name: string;
};
const Barchart = ({ data, categories, name }: Props) => {
  const [chartData] = useState({
    labels: categories,
    series: [
      {
        name: name,
        data: data,
      },
    ],
    options: {
      chart: {
        type: "bar" as "bar",
        height: 380,
      },
      legend: {
        show: false,
      },
      dataLabels: {
        enabled: true,
        formatter: (value: any) => `${value}`,
      },
      colors: ["#005437", "#CFFFEE", "#027D52", "#B1FFE3"],
      plotOptions: {
        bar: {
          columnWidth: "45%",
          distributed: true,
        },
      },
      xaxis: {
        categories: categories,
        labels: {
          style: {
            colors: "#667185",
            fontSize: "12px",
          },
        },
      },
      title: {
        text: "",
      },
      //   tooltip: {
      //     x: {
      //       formatter: (
      //         val: string | number | Date | dayjs.Dayjs | null | undefined
      //       ) => "Q" + dayjs(val).quarter() + " " + dayjs(val).format("YYYY"),
      //     },
      //   },
    },
  });

  return (
    <div id="chart">
      <ReactApexChart
        options={chartData.options}
        series={chartData.series}
        type="bar"
        height={380}
      />
    </div>
  );
};

export default Barchart;
