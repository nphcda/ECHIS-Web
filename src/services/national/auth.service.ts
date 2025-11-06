import { axiosInstance } from "@/utils/axiosConfig";
import axios from "axios";

export const login = async ({
  email,
  password,
}: {
  email: string;
  password: string;
}) => {
  try {
    const response = await axiosInstance.post("/National/account/login", {
      email,
      password,
    });
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("error::", {
        statusCode: error.response?.status,
        message: error.message,
        data: error.response?.data,
      });
    }
  }
};
export const refreshAuthToken = async () => {
  try {
    const response = await axiosInstance.post("/National/account/refreshtoken");
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      console.error("error::", {
        statusCode: error.response?.status,
        message: error.message,
        data: error.response?.data,
      });
    }
  }
};
