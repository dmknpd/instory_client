import axios, {
  AxiosInstance,
  AxiosError,
  InternalAxiosRequestConfig,
} from "axios";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

// Track refresh state to prevent race conditions
let refreshPromise: Promise<void> | null = null;

const getAccessToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("accessToken");
};

const setAccessToken = (token: string): void => {
  if (typeof window !== "undefined") {
    localStorage.setItem("accessToken", token);
  }
};

const clearAccessToken = (): void => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("accessToken");
  }
};

// Request interceptor - add Authorization header with access token
api.interceptors.request.use((config) => {
  const accessToken = getAccessToken();
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

// Response interceptor for handling 401 and token refresh
api.interceptors.response.use(
  (response) => {
    // If response contains accessToken, store it
    const accessToken = response.data?.data?.accessToken;
    if (accessToken) {
      setAccessToken(accessToken);
    }
    console.log("API Response:", response.config.url, response.status);
    return response;
  },
  async (error: AxiosError) => {
    console.log(
      "API Error:",
      error.config?.url,
      error.response?.status,
      error.message,
    );
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    // If error is 401 (Unauthorized) and not a retry attempt and not a login/register request
    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url?.includes("/auth/login") &&
      !originalRequest.url?.includes("/auth/register")
    ) {
      console.log("Attempting token refresh...");
      originalRequest._retry = true;

      // If already refreshing, wait for it to complete
      if (refreshPromise) {
        await refreshPromise;
        return api(originalRequest);
      }

      // Start new refresh
      refreshPromise = (async () => {
        try {
          const refreshResponse = await axios.post(
            `${API_BASE_URL}/auth/refresh`,
            {},
            { withCredentials: true },
          );

          const newAccessToken = refreshResponse.data?.data?.accessToken;
          if (newAccessToken) {
            setAccessToken(newAccessToken);
          }

          refreshPromise = null;
          return refreshResponse.data;
        } catch (refreshError) {
          refreshPromise = null;
          clearAccessToken();
          console.error("Token refresh failed:", refreshError);
          // Refresh failed, redirect to login
          if (typeof window !== "undefined") {
            window.location.href = "/login";
          }
          return Promise.reject(refreshError);
        }
      })();

      // Wait for refresh to complete, then retry original request
      await refreshPromise;
      return api(originalRequest);
    }

    return Promise.reject(error);
  },
);

export default api;
