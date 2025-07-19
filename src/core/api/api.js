"use client"

import axios from "axios";
import useAuth from "../zustand/auth.store";

export const axiosInstance = (auth = true) => {
  const http = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  });

  http.interceptors.request.use(
    function (config) {
      const token = useAuth.getState().token;
      

      if (token) {
        config.headers = {
          ...config.headers, Authorization: `Bearer ${token}`,
        };

        // config.headers = {...config.headers, 'content-Type':'application/x-www-form-urlencoded'}
      }
      // console.log(config.headers, token);
      // console.log(config);
      return config;
    },
    function (error) {
      // Do something with request error
      return Promise.reject(error);
    }
  );

  http.interceptors.response.use(
    (response) => response,
    async (err) => {
      
        if (
          err?.response?.status === 401 &&
          err?.response?.data?.error === "Unauthorized"
        )  {
          // Ensure this only happens client-side
          if (typeof window !== "undefined") {
            localStorage.clear(); // Clear localStorage on error
            // useAuth.getState().logout(); // Clear Zustand state
  
            // Redirect user to the login page
            window.location.href = "/auth/login";
          }
        }
      
      return Promise.reject(err);
    }
  );

  return http;
};
