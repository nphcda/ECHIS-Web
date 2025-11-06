import axios from "axios";

const domain = import.meta.env.VITE_BASE_URL;

export const axiosInstance = axios.create({
  baseURL: `${domain}/api`,
  headers: {
    "Content-Type": "application/json",
  },
});
