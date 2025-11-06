import { IBaseQueryParams } from "./general.interface";
import { ISignInResponse } from "./responses/auth.interface";
import { IGenerateUserIdResponse } from "./responses/user.interface";

export interface UseSignInProps {
  onSuccess?: (_val: ISignInResponse) => void;
  onReset?: () => void;
  onError?: (message: string) => void;
}
/****************************** Enumerator user Id ***************************************/
export interface UseGenerateUserIdProps {
  onSuccess?: (_val: string) => void;
  onReset?: () => void;
  onError?: (message: string) => void;
}

export interface UseCreateEnumeratorProps {
  onSuccess?: () => void;
  onError?: (error: unknown) => void;
  resetFormData: () => void;
}

export type GetAllIEVSurveyRequestParams = {
  State?: string;
  Lga?: string;
  HouseNumber?: string;
} & IBaseQueryParams;

export type UseGetAllIEVSurveyProps = {
  params?: GetAllIEVSurveyRequestParams;
};
