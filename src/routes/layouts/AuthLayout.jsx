import React from "react";
import { Link, Outlet } from "react-router-dom";
import { Card } from "@/components/ui/Card.jsx";

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-slate-50 grid place-items-center p-6">
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-between">
          <Link to="/" className="font-semibold text-slate-900">
            React SaaS Starter
          </Link>
          <div className="flex items-center gap-3 text-sm font-medium">
            <Link className="text-slate-600 hover:text-slate-900" to="/admin">
              Admin demo
            </Link>
            <a
              className="text-slate-600 hover:text-slate-900"
              href="https://example.com"
              target="_blank"
              rel="noreferrer"
            >
              Docs
            </a>
          </div>
        </div>
        <Card className="p-6">
          <Outlet />
        </Card>
        <p className="mt-6 text-xs text-slate-500">
          Single-tenant starter: swap the API base URL and endpoints to match your backend.
        </p>
      </div>
    </div>
  );
}
