import React from "react";
import { useQuery } from "@tanstack/react-query";
import { adminApi } from "@/lib/api/endpoints.js";
import { Card } from "@/components/ui/Card.jsx";

export default function AuditLogs() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["admin", "auditLogs"],
    queryFn: adminApi.auditLogs,
  });

  const logs = data?.logs ?? data ?? [];

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Audit logs</h1>
        <p className="text-sm text-slate-600">Backed by `GET /admin/audit-logs`.</p>
      </div>

      <Card className="p-0 overflow-hidden">
        {isLoading ? (
          <div className="p-4 text-sm text-slate-600">Loading…</div>
        ) : error ? (
          <div className="p-4 text-sm text-red-700">Failed to load logs</div>
        ) : (
          <ul className="divide-y">
            {logs.length ? (
              logs.map((l, idx) => (
                <li key={l.id || l._id || idx} className="p-3">
                  <div className="font-medium">{l.action || "Action"}</div>
                  <div className="text-xs text-slate-600">
                    {l.actorEmail || l.actor || "—"} • {l.createdAt || "—"}
                  </div>
                </li>
              ))
            ) : (
              <li className="p-3 text-sm text-slate-600">No logs</li>
            )}
          </ul>
        )}
      </Card>
    </div>
  );
}
