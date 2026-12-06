import axios from "axios";

const resolveBackendUrl = () => {
  const configured = (process.env.REACT_APP_BACKEND_URL || "").trim().replace(/\/+$/, "");
  if (configured) return configured;
  if (typeof window !== "undefined" && (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1")) {
    return "http://localhost:8000";
  }
  return "";
};

const BACKEND_URL = resolveBackendUrl();
export const API = `${BACKEND_URL}/api`;
export const IS_TOUCH = typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches;
const TOKEN_KEY = "abc_admin_token";

export const getAdminToken = () => {
  try { return sessionStorage.getItem(TOKEN_KEY) || ""; } catch (e) { return ""; }
};

export const setAdminToken = (token) => {
  try {
    if (token) sessionStorage.setItem(TOKEN_KEY, token);
    else sessionStorage.removeItem(TOKEN_KEY);
  } catch (e) { /* ignore */ }
};

export const clearAdminToken = () => setAdminToken("");

export const http = axios.create({ baseURL: API, withCredentials: true, timeout: 45000 });

http.interceptors.request.use((config) => {
  const token = getAdminToken();
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

http.interceptors.response.use(
  (res) => res,
  (err) => {
    const status = err?.response?.status;
    const url = String(err?.config?.url || "");
    if (status === 401 && (url.includes("/admin/") || url.includes("/auth/me")) && !url.includes("/auth/login")) {
      clearAdminToken();
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("abc:auth-expired"));
      }
    }
    return Promise.reject(err);
  }
);

export const SITE = {
  name: "ABC Rummy Games",
  domain: "ABCRummyGames.com",
  telegram: process.env.REACT_APP_TELEGRAM_URL || "https://t.me/abcrummygames",
  telegramLabel: "Join Telegram",
  email: "contact@abcrummygames.com",
  banner:
    "/banner-3.webp",
};

export const SEO_TAGS =
  "abc rummy games, all rummy app, all yono app, yono rummy, yono arcade, yono 777, yono vip list, all yono app list, all rummy apk, new rummy app, best rummy app, teen patti yono apk, android rummy app, download yono apps, rummy app bonus, 41 bonus rummy, 51 bonus rummy, 500 bonus yono apps, rummy telegram, yono promo code";

export function formatErr(detail) {
  if (detail == null) return "Something went wrong. Please try again.";
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail)) return detail.map((e) => e?.msg || JSON.stringify(e)).join(" ");
  return detail?.msg || String(detail);
}
