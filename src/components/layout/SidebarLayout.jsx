import React, { useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";

import { cn } from "@/lib/utils/cn.js";
import { Button } from "@/components/ui/Button.jsx";

function NavItem({ to, icon: Icon, label, end, onNavigate, badge }) {
  return (
    <NavLink to={to} end={end} onClick={onNavigate}>
      {({ isActive }) => (
        <span
          className={cn(
            "group flex items-center justify-between gap-3 rounded-xl px-3 py-2 text-sm transition",
            isActive ? "bg-slate-900 text-white shadow-sm" : "text-slate-700 hover:bg-slate-100",
          )}
        >
          <span className="flex items-center gap-3">
            <Icon size={18} className="opacity-90" />
            <span className="font-medium">{label}</span>
          </span>
          {badge ? (
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-xs font-semibold",
                isActive ? "bg-white/15 text-white" : "bg-slate-100 text-slate-700",
              )}
            >
              {badge}
            </span>
          ) : null}
        </span>
      )}
    </NavLink>
  );
}

function Sidebar({ header, items, footer, onNavigate }) {
  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white shadow-soft">
      <div className="border-b border-slate-200/70 p-4">{header}</div>
      <nav className="space-y-1 p-2">
        {items.map((item) => (
          <NavItem key={item.to} {...item} onNavigate={onNavigate} />
        ))}
      </nav>
      {footer ? <div className="border-t border-slate-200/70 p-3">{footer}</div> : null}
    </div>
  );
}

export function SidebarLayout({
  brand,
  headerActions,
  sidebarHeader,
  navItems,
  sidebarFooter,
  children,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const items = useMemo(() => navItems.filter(Boolean), [navItems]);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/80 backdrop-blur supports-[backdrop-filter]:bg-white/70">
        <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4">
          <Button
            variant="ghost"
            className="md:hidden"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={18} />
          </Button>
          <div className="min-w-0">{brand}</div>
          <div className="ml-auto flex items-center gap-2">{headerActions}</div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-6 md:grid-cols-[280px_1fr]">
        <aside className="hidden md:block">
          <Sidebar header={sidebarHeader} items={items} footer={sidebarFooter} />
        </aside>
        <main className="min-w-0">{children}</main>
      </div>

      {mobileOpen ? (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-slate-950/40" onClick={() => setMobileOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-[86vw] max-w-sm p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="min-w-0">{brand}</div>
              <Button variant="ghost" aria-label="Close menu" onClick={() => setMobileOpen(false)}>
                <X size={18} />
              </Button>
            </div>
            <Sidebar
              header={sidebarHeader}
              items={items}
              footer={sidebarFooter}
              onNavigate={() => setMobileOpen(false)}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
