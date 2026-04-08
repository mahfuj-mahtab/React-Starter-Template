function mustGet(key) {
  const value = import.meta.env[key];
  if (!value) throw new Error(`Missing required env var: ${key}`);
  return value;
}

export const env = {
  apiBaseUrl: mustGet("VITE_API_BASE_URL"),
  isDev: import.meta.env.DEV,
};
