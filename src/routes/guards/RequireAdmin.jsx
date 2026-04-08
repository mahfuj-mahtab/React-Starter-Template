import React from "react";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "@/store/hooks.js";
import { LoadingScreen } from "@/components/ui/LoadingScreen.jsx";

export function RequireAdmin({ children }) {
  const { bootstrapped, user } = useAppSelector((s) => s.auth);
  const isAdmin = Boolean(user?.isAdmin);

  if (!bootstrapped) return <LoadingScreen label="Restoring session…" />;
  if (!isAdmin) return <Navigate to="/app" replace />;
  return children;
}
