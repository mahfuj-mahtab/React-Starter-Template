import React, { useEffect } from "react";
import { RouterProvider } from "@/routes/RouterProvider.jsx";
import { useAppDispatch, useAppSelector } from "@/store/hooks.js";
import { bootstrapAuth } from "@/store/thunks/authThunks.js";

export default function App() {
  const dispatch = useAppDispatch();
  const bootstrapped = useAppSelector((s) => s.auth.bootstrapped);

  useEffect(() => {
    dispatch(bootstrapAuth());
  }, [dispatch]);

  if (!bootstrapped) {
    return (
      <div className="min-h-screen grid place-items-center bg-slate-50">
        <div className="text-slate-900 font-semibold">Loading…</div>
      </div>
    );
  }

  return <RouterProvider />;
}
