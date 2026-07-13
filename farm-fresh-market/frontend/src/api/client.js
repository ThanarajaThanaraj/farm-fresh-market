import axios from "axios";

// In dev, Vite proxies /api to the FastAPI server (see vite.config.js).
// In production, set VITE_API_BASE_URL to the deployed API origin.
const baseURL = import.meta.env.VITE_API_BASE_URL || "/api";

const apiClient = axios.create({
  baseURL,
  timeout: 10000,
});

// Normalize errors into a friendly message every caller can rely on.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.detail ||
      error.message ||
      "Something went wrong. Please try again.";
    return Promise.reject(new Error(message));
  }
);

export default apiClient;
