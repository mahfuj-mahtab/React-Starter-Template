import React from "react";
import { Card } from "@/components/ui/Card.jsx";
import { useAppSelector } from "@/store/hooks.js";

export default function Profile() {
  const user = useAppSelector((s) => s.auth.user);

  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-semibold">Profile</h1>
        <p className="text-sm text-slate-600">Basic user info from `/me`.</p>
      </div>

      <Card className="p-4">
        <div className="grid gap-3">
          <div>
            <div className="text-xs text-slate-500">Name</div>
            <div className="font-medium">{user?.name || "—"}</div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Email</div>
            <div className="font-medium">{user?.email || "—"}</div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Admin</div>
            <div className="font-medium">{user?.isAdmin ? "Yes" : "No"}</div>
          </div>
        </div>
      </Card>
    </div>
  );
}
