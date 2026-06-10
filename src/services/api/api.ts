import axios, { AxiosInstance } from "axios";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

const api: AxiosInstance = axios.create({
  baseURL: typeof window === "undefined" ? API_BASE_URL : "",
  withCredentials: true,
});

export default api;
