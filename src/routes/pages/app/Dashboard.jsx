import React from "react";
import { Card } from "@/components/ui/Card.jsx";
import { useAppSelector } from "@/store/hooks.js";

export default function Dashboard() {
  const user = useAppSelector((s) => s.auth.user);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-slate-600">Welcome, {user?.name || user?.email}.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-4">
          <div className="text-sm text-slate-600">Plan</div>
          <div className="mt-1 text-lg font-semibold">Starter</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-slate-600">Status</div>
          <div className="mt-1 text-lg font-semibold">Active</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-slate-600">Usage</div>
          <div className="mt-1 text-lg font-semibold">—</div>
        </Card>
      </div>
    </div>
  );
}
