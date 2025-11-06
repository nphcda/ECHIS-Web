import {
  IGetLgaProps,
  IGetSettlementProps,
  IGetWardProps,
} from "@/interfaces/requests/national.interface";
import {
  getLgas,
  getSettlements,
  getStates,
  getWards,
} from "@/services/national/national.service";
import { useQuery } from "@tanstack/react-query";

export const useGetStates = () => {
  const { data, isFetching, isLoading, refetch, ...rest } = useQuery({
    queryKey: ["states"],
    queryFn: getStates,
  });
  return {
    fetchingStates: isFetching,
    isLoadingStates: isLoading,
    refetchStates: refetch,
    states: data,
    rest,
  };
};
export const useGetLgas = ({ state, isEnabled }: IGetLgaProps) => {
  const { data, isFetching, isLoading, refetch, ...rest } = useQuery({
    queryKey: ["lgas", state],
    queryFn: () => getLgas(state),
    enabled: isEnabled,
  });
  return {
    fetchingLgas: isFetching,
    isLoadingLgas: isLoading,
    refetchStates: refetch,
    lgas: data,
    rest,
  };
};

export const useGetWards = ({ state, lga, isEnabled }: IGetWardProps) => {
  const { data, isFetching, isLoading, refetch, ...rest } = useQuery({
    queryKey: ["wards", state, lga],
    queryFn: () => getWards(state, lga),
    enabled: isEnabled,
  });
  return {
    fetchingWards: isFetching,
    isLoadingWards: isLoading,
    refetchWards: refetch,
    wards: data,
    rest,
  };
};

export const useGetSettlements = ({
  state,
  lga,
  ward,
  isEnabled,
}: IGetSettlementProps) => {
  const { data, isFetching, isLoading, refetch, ...rest } = useQuery({
    queryKey: ["settlements", state, lga, ward],
    queryFn: () => getSettlements(state, lga, ward),
    enabled: isEnabled,
  });
  return {
    fetchingSettlements: isFetching,
    isLoadingSettlements: isLoading,
    refetchSettlements: refetch,
    settlements: data,
    rest,
  };
};
