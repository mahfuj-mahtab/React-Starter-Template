import React, { Suspense } from "react";
import { useRoutes } from "react-router-dom";
import { routes } from "@/routes/routes.jsx";
import { LoadingScreen } from "@/components/ui/LoadingScreen.jsx";

export function RouterProvider() {
  const element = useRoutes(routes);
  return <Suspense fallback={<LoadingScreen />}>{element}</Suspense>;
}
