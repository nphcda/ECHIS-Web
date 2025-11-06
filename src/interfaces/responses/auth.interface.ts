import { ISuccessResponse } from "./general.interface";

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  email: string;
  firstName: string;
  id: string;
  lastName: string;
  lga: string;
  phoneNumber: string;
  settlement: string;
  state: string;
  userId: string | null;
  ward: string;
}

export type User = {
  email: string;
  firstName: string;
  id: string;
  lastName: string;
  lga: string;
  phoneNumber: string;
  settlement: string;
  state: string;
  userId: string | null;
  ward: string;
};

export type ISignInResponse = {
  result: LoginResponse;
} & ISuccessResponse;
