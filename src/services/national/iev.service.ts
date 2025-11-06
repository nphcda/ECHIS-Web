import { ParseQueryParams } from "@/interfaces/general.interface";
import { GetAllIEVSurveyRequestParams } from "@/interfaces/queryprops.interface";
import { GetAllIEVSurveyResponse } from "@/interfaces/responses/iev.interface";
import { getRequestParams } from "@/utils/ApiCaller";
import { parseQueryParams } from "@/utils/parseQueryParams";
import toast from "react-hot-toast";

export const getIEVSurveyRecords = async (
  params: GetAllIEVSurveyRequestParams | undefined
) => {
  try {
    const response = await getRequestParams<
      GetAllIEVSurveyRequestParams,
      GetAllIEVSurveyResponse
    >({
      url: "/api/IEVSurvey/data",
      params: parseQueryParams(
        params as unknown as ParseQueryParams
      ) as unknown as GetAllIEVSurveyRequestParams,
    });
    toast.success("Records Retrieved");
    return response;
  } catch (error) {
    console.log(error);
    throw error;
  }
};
