export const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "https://tradzen-backend.onrender.com"
).replace(/\/+$/, "");

export const DASHBOARD_URL =
  import.meta.env.VITE_DASHBOARD_URL ||
  "https://tradzen-dashboard.onrender.com";
