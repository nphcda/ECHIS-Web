import axios, { InternalAxiosRequestConfig } from "axios";
import useStore from "@/lib/store";

const Api = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
});

Api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = useStore.getState().auth?.accessToken;

    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

Api.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export default Api;
