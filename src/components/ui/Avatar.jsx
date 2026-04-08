import React from "react";
import { cn } from "@/lib/utils/cn.js";

function initialsFrom(value) {
  const text = String(value || "").trim();
  if (!text) return "?";

  const parts = text.split(/\s+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0].slice(0, 1) + parts[parts.length - 1].slice(0, 1)).toUpperCase();
}

export function Avatar({ name, email, className }) {
  const initials = initialsFrom(name || email);
  return (
    <div
      className={cn(
        "inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-xs font-semibold text-white ring-1 ring-white/50",
        className,
      )}
      aria-hidden
    >
      {initials}
    </div>
  );
}
