import { api } from "@/lib/api/client.js";

export const authApi = {
  async login(payload) {
    const { data } = await api.post("/auth/login", payload);
    return data;
  },
  async register(payload) {
    const { data } = await api.post("/auth/register", payload);
    return data;
  },
  async logout() {
    const { data } = await api.post("/auth/logout");
    return data;
  },
  async me() {
    const { data } = await api.get("/me");
    return data;
  },
  async forgotPassword(payload) {
    const { data } = await api.post("/auth/forgot-password", payload);
    return data;
  },
  async resetPassword(payload) {
    const { data } = await api.post("/auth/reset-password", payload);
    return data;
  },
};

export const adminApi = {
  async users() {
    const { data } = await api.get("/admin/users");
    return data;
  },
  async auditLogs() {
    const { data } = await api.get("/admin/audit-logs");
    return data;
  },
  async getSettings() {
    const { data } = await api.get("/admin/settings");
    return data;
  },
  async updateSettings(payload) {
    const { data } = await api.put("/admin/settings", payload);
    return data;
  },
};
