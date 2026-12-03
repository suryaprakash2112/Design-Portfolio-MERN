import axios from "axios";

const api = axios.create({ baseURL: "/api" });

// Attach the JWT to every request if we have one
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const errMsg = (err) =>
  err?.response?.data?.message || err?.message || "Something went wrong";

export default api;
