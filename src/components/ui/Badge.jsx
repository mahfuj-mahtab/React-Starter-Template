import React from "react";
import { cn } from "@/lib/utils/cn.js";

export function Badge({ className, variant = "default", ...props }) {
  const variants = {
    default: "bg-slate-100 text-slate-700",
    primary: "bg-slate-900 text-white",
    info: "bg-blue-50 text-blue-700",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
