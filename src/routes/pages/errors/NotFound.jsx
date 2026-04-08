import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button.jsx";

export default function NotFound() {
  return (
    <div className="min-h-screen grid place-items-center p-6">
      <div className="max-w-md w-full">
        <h1 className="text-2xl font-semibold">Page not found</h1>
        <p className="mt-1 text-sm text-slate-600">The page you’re looking for doesn’t exist.</p>
        <div className="mt-6">
          <Link to="/app">
            <Button>Go to app</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
