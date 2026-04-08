import React from "react";
import { Navigate } from "react-router-dom";
import { useAppSelector } from "@/store/hooks.js";
import { LoadingScreen } from "@/components/ui/LoadingScreen.jsx";

export function RedirectIfAuthed({ children }) {
  const { bootstrapped, accessToken, user } = useAppSelector((s) => s.auth);

  if (!bootstrapped) return <LoadingScreen label="Restoring session…" />;

  if (accessToken && user) return <Navigate to="/app" replace />;
  return children;
}
