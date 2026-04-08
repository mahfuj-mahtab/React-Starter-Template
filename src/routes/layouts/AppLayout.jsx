import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, Settings, UserCircle, Shield } from "lucide-react";
import { cn } from "@/lib/utils/cn.js";
import { Button } from "@/components/ui/Button.jsx";
import { useAppDispatch, useAppSelector } from "@/store/hooks.js";
import { logout as logoutThunk } from "@/store/thunks/authThunks.js";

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

export default function AppLayout() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-[260px_1fr]">
      <aside className="border-r border-slate-200/70 bg-white p-4">
        <div className="mb-4">
          <div className="font-semibold tracking-tight">App</div>
          <div className="text-xs text-slate-500 truncate">{user?.email}</div>
        </div>
        <nav className="space-y-1">
          <Item to="/app" icon={LayoutDashboard} end>
            Dashboard
          </Item>
          <Item to="/app/profile" icon={UserCircle}>
            Profile
          </Item>
          <Item to="/app/settings" icon={Settings}>
            Settings
          </Item>
          {user?.isAdmin ? (
            <Item to="/admin" icon={Shield}>
              Admin
            </Item>
          ) : null}
        </nav>
        <div className="mt-6">
          <Button
            variant="secondary"
            className="w-full"
            onClick={async () => {
              await dispatch(logoutThunk()).unwrap();
              navigate("/login", { replace: true });
            }}
          >
            Logout
          </Button>
        </div>
      </aside>
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
}
