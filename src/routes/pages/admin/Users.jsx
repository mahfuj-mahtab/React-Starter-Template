import React from "react";
import { useQuery } from "@tanstack/react-query";

import { adminApi } from "@/lib/api/endpoints.js";
import { Card } from "@/components/ui/Card.jsx";

export default function Users() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["admin", "users"],
    queryFn: adminApi.users,
  });

  const users = data?.users ?? data ?? [];

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Users</h1>
        <p className="text-sm text-slate-600">Backed by `GET /admin/users`.</p>
      </div>

      <Card className="p-0 overflow-hidden">
        {isLoading ? (
          <div className="p-4 text-sm text-slate-600">Loading…</div>
        ) : error ? (
          <div className="p-4 text-sm text-red-700">Failed to load users</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-slate-100 text-slate-700">
              <tr>
                <th className="text-left font-medium p-3">Name</th>
                <th className="text-left font-medium p-3">Email</th>
                <th className="text-left font-medium p-3">Admin</th>
              </tr>
            </thead>
            <tbody>
              {users.length ? (
                users.map((u) => (
                  <tr key={u.id || u._id || u.email} className="border-t">
                    <td className="p-3">{u.name || "—"}</td>
                    <td className="p-3">{u.email || "—"}</td>
                    <td className="p-3">{u.isAdmin ? "Yes" : "No"}</td>
                  </tr>
                ))
              ) : (
                <tr className="border-t">
                  <td className="p-3 text-slate-600" colSpan={3}>
                    No users
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}
