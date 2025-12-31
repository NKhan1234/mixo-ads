"use client";

import { BarChart3, Home, Menu, Settings } from "lucide-react";
import { useState } from "react";

export default function DashboardLayout({ children }) {
  const [open, setOpen] = useState(true);

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* SIDEBAR */}
      <aside
        className={`${
          open ? "w-64" : "w-16"
        } transition-all duration-300 border-r bg-muted/40`}
      >
        {/* Logo */}
        <div className="flex items-center gap-2 px-4 py-4 border-b">
          <BarChart3 className="size-6 shrink-0" />
          {open && (
            <div className="flex flex-col">
              <span className="text-sm font-semibold">Campaign Monitor</span>
              <span className="text-xs text-muted-foreground">
                Analytics Dashboard
              </span>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="p-2 space-y-1">
          <NavItem icon={<Home />} label="Dashboard" open={open} active />
          <NavItem icon={<BarChart3 />} label="Campaigns" open={open} />
          <NavItem icon={<Settings />} label="Settings" open={open} />
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <div className="flex-1 flex flex-col">
        {/* TOP HEADER */}
        <header className="flex h-14 items-center gap-4 border-b px-6">
          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-md hover:bg-muted transition"
          >
            <Menu className="size-5" />
          </button>
          <h2 className="font-semibold">Overview</h2>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  );
}

/* ---------------- NAV ITEM ---------------- */

function NavItem({ icon, label, open, active = false }) {
  return (
    <button
      className={`flex items-center gap-3 w-full rounded-md px-3 py-2 text-sm transition
        ${active ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}
    >
      <span className="shrink-0">{icon}</span>
      {open && <span>{label}</span>}
    </button>
  );
}
