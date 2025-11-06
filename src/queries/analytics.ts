import { useAnalyticsService } from "@/services/shared/analytics.service";
import { useQuery } from "@tanstack/react-query";

export const useGetAnalytics = () => {
  const { getAnalyticsData } = useAnalyticsService();
  const { isLoading, isFetching, data, refetch, ...rest } = useQuery({
    queryKey: ["analytics"],
    queryFn: () => getAnalyticsData(),
  });

  return {
    fetchingAnalytics: isFetching,
    isLoadingAnalytics: isLoading,
    refetchAnalytics: refetch,
    analyticsData: data,
    rest,
  };
};
