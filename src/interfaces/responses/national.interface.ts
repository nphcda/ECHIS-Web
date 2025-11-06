import { ISuccessResponse } from "./general.interface";

export type IGetStatesResponse = {
  result: string[];
} & ISuccessResponse;

export type IGetLgasResponse = {
  result: string[];
} & ISuccessResponse;

export type IGetWardsResponse = {
  result: string[];
} & ISuccessResponse;
interface ISettlement {
  name: string;
  teamCode: string;
}
export type IGetSettlementsResponse = {
  result: ISettlement[];
} & ISuccessResponse;
