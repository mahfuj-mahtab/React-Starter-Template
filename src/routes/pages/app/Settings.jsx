import React from "react";
import { Card } from "@/components/ui/Card.jsx";

export default function Settings() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Settings</h1>
        <p className="text-sm text-slate-600">Put app settings, billing, and integrations here.</p>
      </div>

      <Card className="p-4">
        <div className="text-sm text-slate-700">
          Recommended next modules: billing, invoices, webhooks, email templates, audit logs.
        </div>
      </Card>
    </div>
  );
}
