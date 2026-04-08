import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import { Users, Activity, LayoutDashboard, Settings } from "lucide-react";
import { cn } from "@/lib/utils/cn.js";

function Item({ to, icon: Icon, children, end }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition",
          isActive ? "bg-slate-900 text-white shadow-sm" : "text-slate-700 hover:bg-slate-100",
        )
      }
    >
      <Icon size={18} className="opacity-90" />
      <span>{children}</span>
    </NavLink>
  );
}

export default function AdminLayout() {
  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-[260px_1fr]">
      <aside className="border-r border-slate-200/70 bg-white p-4">
        <div className="mb-4">
          <div className="font-semibold tracking-tight">Admin</div>
          <div className="text-xs text-slate-500">Public demo (no login)</div>
        </div>
        <nav className="space-y-1">
          <Item to="/admin" icon={LayoutDashboard} end>
            Overview
          </Item>
          <Item to="/admin/users" icon={Users}>
            Users
          </Item>
          <Item to="/admin/audit-logs" icon={Activity}>
            Audit Logs
          </Item>
          <Item to="/admin/settings" icon={Settings}>
            Settings
          </Item>
        </nav>
      </aside>
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
}
