import { getIEVSurveyRecords } from "@/services/national/iev.service";
import { useQuery } from "@tanstack/react-query";
import { UseGetAllIEVSurveyProps } from "@/interfaces/queryprops.interface";

export const useGetIEVsurveyRecords = (props: UseGetAllIEVSurveyProps) => {
  const { params } = props;
  const { data, isFetching, isLoading, refetch, ...rest } = useQuery({
    queryKey: ["getAllIEVRecords", params],
    queryFn: () => getIEVSurveyRecords(params),
    enabled: true,
  });
  return {
    fetchingIevRecords: isFetching,
    isLoadingIevRecords: isLoading,
    refetchIevRecords: refetch,
    ievRecords: data,
    rest,
  };
};
