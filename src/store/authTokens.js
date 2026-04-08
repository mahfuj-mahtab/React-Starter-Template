import { storage } from "@/lib/utils/storage.js";

const TOKEN_KEY = "tokens";

export function getStoredTokens() {
  return storage.get(TOKEN_KEY);
}

export function setStoredTokens(tokens) {
  if (!tokens) return storage.remove(TOKEN_KEY);
  storage.set(TOKEN_KEY, tokens);
}
