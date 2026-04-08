import { createSlice } from "@reduxjs/toolkit";
import { getStoredTokens } from "@/store/authTokens.js";

const tokens = getStoredTokens();

const initialState = {
  bootstrapped: false,
  user: null,
  accessToken: tokens?.accessToken ?? null,
  refreshToken: tokens?.refreshToken ?? null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setBootstrapped(state, action) {
      state.bootstrapped = action.payload ?? true;
    },
    setUser(state, action) {
      state.user = action.payload ?? null;
    },
    setTokens(state, action) {
      state.accessToken = action.payload?.accessToken ?? null;
      state.refreshToken = action.payload?.refreshToken ?? null;
    },
    clearAuth(state) {
      state.user = null;
      state.accessToken = null;
      state.refreshToken = null;
    },
  },
});

export const authActions = authSlice.actions;
export const authReducer = authSlice.reducer;
