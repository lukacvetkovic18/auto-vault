import axios from "axios";

export const axiosInstance = axios.create({
    baseURL: 'http://localhost:5080/api',
    // baseURL: import.meta.env.VITE_BASE_URL,
    timeout: 5000,
});

axiosInstance.interceptors.request.use(
    config => {
      const token = localStorage.getItem('token')
      if (token) {
        config.headers['Authorization'] = `Bearer ${token}`;
      }
      return config;
    },
    error => {
      return Promise.reject(error)
    }
)