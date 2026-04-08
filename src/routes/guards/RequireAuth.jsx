import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAppSelector } from "@/store/hooks.js";
import { LoadingScreen } from "@/components/ui/LoadingScreen.jsx";

export function RequireAuth({ children }) {
  const location = useLocation();
  const { bootstrapped, accessToken, user } = useAppSelector((s) => s.auth);

  if (!bootstrapped) return <LoadingScreen label="Restoring session…" />;

  if (!accessToken || !user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}
