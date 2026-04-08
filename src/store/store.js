import { configureStore } from "@reduxjs/toolkit";
import { configureAuthSession } from "@/lib/api/authSession.js";
import { authActions, authReducer } from "@/store/slices/authSlice.js";
import { setStoredTokens } from "@/store/authTokens.js";

export const store = configureStore({
  reducer: {
    auth: authReducer,
  },
});

configureAuthSession({
  getAccessToken: () => store.getState().auth.accessToken,
  getRefreshToken: () => store.getState().auth.refreshToken,
  setTokens: (tokens) => {
    setStoredTokens(tokens);
    store.dispatch(authActions.setTokens(tokens));
  },
  clearAuth: () => {
    setStoredTokens(null);
    store.dispatch(authActions.clearAuth());
  },
});
