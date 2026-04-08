import React from "react";
import { Card } from "@/components/ui/Card.jsx";

export default function AdminDashboard() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Admin overview</h1>
        <p className="text-sm text-slate-600">Single-tenant admin pages for internal management.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-4">
          <div className="text-sm text-slate-600">Users</div>
          <div className="mt-1 text-lg font-semibold">—</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-slate-600">Audit logs</div>
          <div className="mt-1 text-lg font-semibold">—</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-slate-600">System</div>
          <div className="mt-1 text-lg font-semibold">OK</div>
        </Card>
      </div>
    </div>
  );
}
