import React from "react";
import { cn } from "@/lib/utils/cn.js";

export const Input = React.forwardRef(function Input(
  { className, label, error, hint, ...props },
  ref,
) {
  return (
    <label className="block">
      {label ? <div className="text-sm font-medium text-slate-800">{label}</div> : null}
      <input
        ref={ref}
        className={cn(
          "mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm shadow-sm transition placeholder:text-slate-400 focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50",
          error
            ? "border-red-300 focus-visible:ring-red-300"
            : "border-slate-200 focus-visible:ring-slate-400",
          className,
        )}
        {...props}
      />
      {error ? <div className="mt-1 text-xs text-red-700">{error}</div> : null}
      {!error && hint ? <div className="mt-1 text-xs text-slate-500">{hint}</div> : null}
    </label>
  );
});
