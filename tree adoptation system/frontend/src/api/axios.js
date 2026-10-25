import axios from "axios";

// Central axios instance - every API file imports this instead of axios directly
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

// Attach the saved JWT (if any) to every outgoing request
api.interceptors.request.use((config) => {
  const stored = localStorage.getItem("rootandring_user");
  if (stored) {
    const { token } = JSON.parse(stored);
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
