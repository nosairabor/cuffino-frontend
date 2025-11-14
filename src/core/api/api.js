import axios from "axios";
import useAuth from "@/core/zustand/auth.store";

// Retrieve the base url from environment variables or set a default
const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL;

// Create an Axios instance with a base URL and default headers
const axiosInstance = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add a request interceptor to include the API token and Bearer token in headers
axiosInstance.interceptors.request.use(
  (config) => {
    // Retrieve tokens and other required information from localStorage
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token"); // Assuming Bearer token is stored here

      // Add Bearer token to request headers if it exists
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
        axiosInstance.defaults.headers.common[
          "Authorization"
        ] = `Bearer ${token}`;
      }
    }
    if (config.data instanceof FormData) {
      // If it's a FormData request, we don't need to set Content-Type manually, it'll be automatically done by axios
      delete config.headers["Content-Type"];
    }

    return config;
  },
  (error) => {
    // Handle request error
    return Promise.reject(error);
  }
);

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error) => {
    const prevRequest = error?.config;
    if (error?.response?.status === 401) {
      // Get current pathname for redirect reference
      const currentPath =
        typeof window !== "undefined" ? window.location.pathname : "/";      

      // Clear localStorage
      if (typeof window !== "undefined") {
        localStorage.clear();


        //comented it out becauase it caused unusual refreshes in the login page, the redirect should be fine
        // Redirect to login page with ref link
        // const loginUrl = `/login?from=${encodeURIComponent(currentPath)}`;
        // window.location.href = loginUrl;
      }
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
