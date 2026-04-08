import { createAsyncThunk } from "@reduxjs/toolkit";
import { authApi } from "@/lib/api/endpoints.js";
import { authActions } from "@/store/slices/authSlice.js";
import { setStoredTokens } from "@/store/authTokens.js";

function pickUser(res) {
  return res?.user ?? res?.data?.user ?? null;
}

function pickTokens(res) {
  const accessToken = res?.accessToken ?? res?.data?.accessToken ?? null;
  const refreshToken = res?.refreshToken ?? res?.data?.refreshToken ?? null;
  return { accessToken, refreshToken };
}

export const bootstrapAuth = createAsyncThunk(
  "auth/bootstrap",
  async (_, { dispatch, getState }) => {
    const { accessToken } = getState().auth;
    if (!accessToken) {
      dispatch(authActions.setBootstrapped(true));
      return;
    }

    try {
      const me = await authApi.me();
      dispatch(authActions.setUser(me?.user ?? me ?? null));
    } catch {
      setStoredTokens(null);
      dispatch(authActions.clearAuth());
    } finally {
      dispatch(authActions.setBootstrapped(true));
    }
  },
);

export const login = createAsyncThunk("auth/login", async (payload, { dispatch }) => {
  const res = await authApi.login(payload);
  const user = pickUser(res);
  const tokens = pickTokens(res);
  setStoredTokens(tokens);
  dispatch(authActions.setTokens(tokens));
  dispatch(authActions.setUser(user));
  return { user };
});

export const register = createAsyncThunk("auth/register", async (payload, { dispatch }) => {
  const res = await authApi.register(payload);
  const user = pickUser(res);
  const tokens = pickTokens(res);
  setStoredTokens(tokens);
  dispatch(authActions.setTokens(tokens));
  dispatch(authActions.setUser(user));
  return { user };
});

export const logout = createAsyncThunk("auth/logout", async (_, { dispatch }) => {
  try {
    await authApi.logout();
  } catch {
    // ignore
  } finally {
    setStoredTokens(null);
    dispatch(authActions.clearAuth());
  }
});
