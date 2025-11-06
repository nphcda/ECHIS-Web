import { useMutation } from "@tanstack/react-query";
import { axiosInstance } from "@/utils/axiosConfig";
import axios, { AxiosResponse } from "axios";
import { LoginRequest } from "@/interfaces/requests/auth.interface";
import {
  ApiResponse,
  ErrorResponse,
} from "@/interfaces/responses/api.interface";
import {
  ISignInResponse,
  LoginResponse,
} from "@/interfaces/responses/auth.interface";
import handleAPIError from "@/utils/apiErrorMessage";
import { UseSignInProps } from "@/interfaces/queryprops.interface";

export const useLogin = (props: UseSignInProps) => {
  const { onError, onSuccess } = props;
  const {
    mutate,
    mutateAsync,
    isError,
    isPending,
    isSuccess,
    error,
    data,
    reset,
  } = useMutation<ISignInResponse, ErrorResponse, LoginRequest>({
    mutationFn: async ({ email, password }) => {
      const res = await axiosInstance.post<
        LoginRequest,
        AxiosResponse<ISignInResponse>
      >("/National/account/login", {
        email,
        password,
      });
      return res.data;
    },
    onSuccess: (values) => {
      if (onSuccess) {
        onSuccess(values);
      }
    },
    onError: (error: unknown) => {
      if (onError) {
        reset();
        onError(handleAPIError(error));
      }
    },
  });

  return {
    login: mutate,
    loginAsync: mutateAsync,
    logginIn: isPending,
    isError,
    isSuccess,
    error,
    data,
    reset,
  };
};

export const useRefreshToken = () =>
  useMutation<LoginResponse, ErrorResponse, void>({
    mutationFn: async () => {
      const res = await axiosInstance.post<LoginResponse>(
        "/National/account/refreshtoken"
      );
      return res.data;
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        console.error("Refresh error:", {
          statusCode: error.response?.status,
          message: error.message,
          data: error.response?.data,
        });
      }
    },
  });
