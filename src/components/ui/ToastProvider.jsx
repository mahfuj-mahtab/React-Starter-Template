import React from "react";
import { Toaster } from "react-hot-toast";

export function ToastProvider({ children }) {
  return (
    <>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: "#0f172a", color: "#fff" },
        }}
      />
    </>
  );
}
