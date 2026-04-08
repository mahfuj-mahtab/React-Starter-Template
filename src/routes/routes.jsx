import React from "react";
import { Navigate } from "react-router-dom";

import { RequireAuth } from "@/routes/guards/RequireAuth.jsx";
import { RequireAdmin } from "@/routes/guards/RequireAdmin.jsx";
import { RedirectIfAuthed } from "@/routes/guards/RedirectIfAuthed.jsx";

import AuthLayout from "@/routes/layouts/AuthLayout.jsx";
import AppLayout from "@/routes/layouts/AppLayout.jsx";
import AdminLayout from "@/routes/layouts/AdminLayout.jsx";

const Login = React.lazy(() => import("@/routes/pages/auth/Login.jsx"));
const Register = React.lazy(() => import("@/routes/pages/auth/Register.jsx"));
const ForgotPassword = React.lazy(() => import("@/routes/pages/auth/ForgotPassword.jsx"));
const ResetPassword = React.lazy(() => import("@/routes/pages/auth/ResetPassword.jsx"));

const AppDashboard = React.lazy(() => import("@/routes/pages/app/Dashboard.jsx"));
const AppProfile = React.lazy(() => import("@/routes/pages/app/Profile.jsx"));
const AppSettings = React.lazy(() => import("@/routes/pages/app/Settings.jsx"));

const AdminDashboard = React.lazy(() => import("@/routes/pages/admin/AdminDashboard.jsx"));
const AdminUsers = React.lazy(() => import("@/routes/pages/admin/Users.jsx"));
const AdminAuditLogs = React.lazy(() => import("@/routes/pages/admin/AuditLogs.jsx"));
const AdminSettings = React.lazy(() => import("@/routes/pages/admin/AdminSettings.jsx"));
const NotFound = React.lazy(() => import("@/routes/pages/errors/NotFound.jsx"));

export const routes = [
  { path: "/", element: <Navigate to="/app" replace /> },
  {
    element: (
      <RedirectIfAuthed>
        <AuthLayout />
      </RedirectIfAuthed>
    ),
    children: [
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      { path: "/forgot-password", element: <ForgotPassword /> },
      { path: "/reset-password", element: <ResetPassword /> },
    ],
  },
  {
    path: "/app",
    element: (
      <RequireAuth>
        <AppLayout />
      </RequireAuth>
    ),
    children: [
      { index: true, element: <AppDashboard /> },
      { path: "profile", element: <AppProfile /> },
      { path: "settings", element: <AppSettings /> },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: "users", element: <AdminUsers /> },
      { path: "audit-logs", element: <AdminAuditLogs /> },
      { path: "settings", element: <AdminSettings /> },
    ],
  },
  { path: "*", element: <NotFound /> },
];
