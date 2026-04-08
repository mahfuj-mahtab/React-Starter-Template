import React from "react";

export function LoadingScreen({ label = "Loading…" }) {
  return (
    <div className="min-h-screen grid place-items-center bg-slate-50">
      <div className="flex items-center gap-3 text-slate-900">
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-slate-900" />
        <span className="font-semibold">{label}</span>
      </div>
    </div>
  );
}
