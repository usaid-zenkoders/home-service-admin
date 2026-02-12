import axios from "axios";
import { deleteCookie, getCookie } from "cookies-next";

// Safely cast the cookies object
const token = getCookie("accessToken");
const accessToken = token ? `Bearer ${token}` : "";

// Define API base URL
export const API_BASE_URL = getCookie("API_URL")
  ? (getCookie("API_URL") as string)
  : process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";
// Define default headers
const headers = {
  "Content-Type": "application/json",
  Accept: "application/json",
  Authorization: accessToken,
  "ngrok-skip-browser-warning": "69420",
};

// Create Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers,
});

// Add a request interceptor
api.interceptors.request.use(
  (config) => {
    const token = getCookie("accessToken");
    const accessToken = token ? `Bearer ${token}` : "";

    if (accessToken) {
      config.headers.Authorization = accessToken;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401 || error.response?.status === 403) {
      deleteCookie("accessToken");

      if (typeof window !== "undefined") {
        localStorage.clear();
        sessionStorage.clear();

        // eslint-disable-next-line
        const queryClient = (window as any).queryClient;
        if (queryClient) {
          queryClient.clear();
        }

        window.location.replace("/login");
      }
    }

    return Promise.reject(error);
  },
);

export default api;
