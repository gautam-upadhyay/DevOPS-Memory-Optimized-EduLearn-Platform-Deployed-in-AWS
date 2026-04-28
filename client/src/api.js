import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("edulearn_token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const getErrorMessage = (error) => {
  if (error.code === "ERR_NETWORK") {
    return "Backend API is not reachable. Start the server and confirm MongoDB Atlas settings in server/.env.";
  }

  return error.response?.data?.message || error.message || "Something went wrong";
};

export default api;
