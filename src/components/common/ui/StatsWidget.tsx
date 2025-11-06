import React from "react";
import { StatsCard } from "./Statscard";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

type Props = {};

const api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

const StatsWidget = (props: Props) => {
  const { data: stats } = useQuery({
    queryKey: ["stats"],
    queryFn: async () => {
      const response = await api.get("/api/Analytics/web/widget");
      if (response.data.statusCode === 200) {
        return response.data.result;
      }
      throw new Error("Failed to fetch stats");
    },
  });
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
      <StatsCard
        title="Total Submissions"
        value={stats?.totalSubmissions || 0}
        backgroundColor="bg-primary"
      />
      <StatsCard
        title="Total Pregnant Women"
        value={stats?.totalPregnantWomen || 0}
        backgroundColor="bg-lime-500"
        isGreenThumb={true}
      />
      <StatsCard
        title="Households"
        value={stats?.households || 0}
        backgroundColor="bg-[#EE6471]"
      />
      <StatsCard
        title="Total Enumerators"
        value={stats?.totalEnumerators || 0}
        backgroundColor="bg-[#D72FEB]"
      />
    </div>
  );
};

export default StatsWidget;
