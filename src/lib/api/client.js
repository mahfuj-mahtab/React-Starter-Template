import axios from "axios";
import { env } from "@/lib/config/env.js";
import { getAuthSession } from "@/lib/api/authSession.js";

const api = axios.create({
  baseURL: env.apiBaseUrl,
  headers: { "Content-Type": "application/json" },
});

let refreshPromise = null;

api.interceptors.request.use((config) => {
  const accessToken = getAuthSession().getAccessToken();
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config;
    const status = error?.response?.status;
    const url = original?.url || "";

    if (!original || status !== 401 || original._retry) {
      throw error;
    }

    if (url.includes("/auth/refresh")) {
      getAuthSession().clearAuth();
      throw error;
    }

    original._retry = true;
    const { clearAuth, setTokens } = getAuthSession();
    const refreshToken = getAuthSession().getRefreshToken();
    if (!refreshToken) {
      clearAuth();
      throw error;
    }

    try {
      if (!refreshPromise) {
        refreshPromise = api.post("/auth/refresh", { refreshToken }).then((r) => r.data);
      }
      const data = await refreshPromise;
      refreshPromise = null;

      const newAccess = data.accessToken ?? data?.data?.accessToken;
      const newRefresh = data.refreshToken ?? data?.data?.refreshToken ?? refreshToken;
      if (!newAccess) throw new Error("Refresh did not return accessToken");
      setTokens({ accessToken: newAccess, refreshToken: newRefresh });

      original.headers.Authorization = `Bearer ${newAccess}`;
      return api.request(original);
    } catch (e) {
      refreshPromise = null;
      clearAuth();
      throw e;
    }
  },
);

export { api };
