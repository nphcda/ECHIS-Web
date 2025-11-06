import { AnalyticsData } from "@/interfaces/responses/analytics.interface";
import { ApiResponse } from "@/interfaces/responses/api.interface";
import { axiosInstance } from "@/utils/axiosConfig";
import axios from "axios";

export const useAnalyticsService = () => {
  const getAnalyticsData = async () => {
    try {
      const response = await axiosInstance.get<ApiResponse<AnalyticsData>>(
        "/Analytics/web/chart"
      );
      return response.data.result;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error("error getting analytics::", {
          statusCode: error.response?.status,
          message: error.message,
          data: error.response?.data,
        });
      }
    }
  };

  return { getAnalyticsData };
};
