import {
  IGetLgasResponse,
  IGetSettlementsResponse,
  IGetStatesResponse,
} from "@/interfaces/responses/national.interface";
import { getRequest } from "@/utils/ApiCaller";

export const getStates = async () => {
  try {
    const response = await getRequest<IGetStatesResponse>({
      url: "/api/National/states",
    });
    return response.result;
  } catch (error) {
    throw error;
  }
};
export const getLgas = async (state: string) => {
  try {
    const response = await getRequest<IGetLgasResponse>({
      url: `/api/National/lgas?state=${state}`,
    });
    return response.result;
  } catch (error) {
    throw error;
  }
};
export const getWards = async (state: string, lga: string) => {
  try {
    const response = await getRequest<IGetLgasResponse>({
      url: `/api/National/Wards?state=${state}&lga=${lga}`,
    });
    return response.result;
  } catch (error) {
    throw error;
  }
};

export const getSettlements = async (
  state: string,
  lga: string,
  ward: string
) => {
  try {
    const response = await getRequest<IGetSettlementsResponse>({
      url: `/api/National/settlements?state=${state}&lga=${lga}&ward=${ward}`,
    });
    return response.result;
  } catch (error) {
    throw error;
  }
};
