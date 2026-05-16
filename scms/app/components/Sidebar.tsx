"use client";

import React, { ReactNode } from "react";
import { useAuth } from "../lib/authContext";
import { NOTIFICATIONS } from "../lib/mockData";

interface NavItem {
  key: string;
  label: string;
  icon: string;
}

interface SidebarProps {
  items: NavItem[];
  active: string;
  onNav: (key: string) => void;
}

export function Sidebar({ items, active, onNav }: SidebarProps) {
  const { user, logout } = useAuth();
  const unread = NOTIFICATIONS.filter(
    (n) => n.receiver_id === user?.user_id && n.status === "Unread"
  ).length;

  return (
    <aside
      className="flex flex-col w-60 min-h-screen bg-[var(--bg2)] border-r border-[var(--border)]"
      style={{ flexShrink: 0 }}
    >
      {/* Logo */}
      <div className="px-6 py-5 border-b border-[var(--border)]">
        <div className="text-[var(--accent)] font-bold text-lg">🌸 CarpoolSys</div>
        <div className="text-[var(--text-dim)] text-xs mt-0.5">Smart Carpooling</div>
      </div>

      {/* User info */}
      <div className="px-4 py-3 border-b border-[var(--border)]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[var(--accent)] flex items-center justify-center text-[var(--bg)] font-bold text-sm">
            {user?.fullname?.[0] ?? "?"}
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-[var(--text)] truncate">{user?.fullname}</div>
            <div className="text-xs text-[var(--text-dim)]">{user?.role}</div>
          </div>
          {unread > 0 && (
            <span className="ml-auto bg-[var(--danger)] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              {unread}
            </span>
          )}
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex-1 py-3 overflow-y-auto">
        {items.map((item) => {
          const isNotif = item.key === "notifications";
          return (
            <button
              key={item.key}
              onClick={() => onNav(item.key)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-all duration-150
                ${active === item.key
                  ? "bg-[var(--accent)] text-[var(--bg)] font-semibold"
                  : "text-[var(--text-dim)] hover:bg-[var(--bg3)] hover:text-[var(--text)]"
                }`}
            >
              <span className="text-base">{item.icon}</span>
              <span className="flex-1 text-left">{item.label}</span>
              {isNotif && unread > 0 && (
                <span className={`text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center
                  ${active === item.key ? "bg-[var(--bg)] text-[var(--accent)]" : "bg-[var(--danger)] text-white"}`}>
                  {unread}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-4 py-4 border-t border-[var(--border)]">
        <button
          onClick={logout}
          className="w-full flex items-center gap-2 px-3 py-2 text-sm text-[var(--danger)] hover:bg-[var(--bg3)] rounded-lg transition-all"
        >
          <span>🚪</span> Logout
        </button>
      </div>
    </aside>
  );
}

// ── Shell (sidebar + content area) ────────────────────────────────────────────
export function DashboardShell({
  navItems,
  active,
  onNav,
  children,
}: {
  navItems: NavItem[];
  active: string;
  onNav: (key: string) => void;
  children: ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <Sidebar items={navItems} active={active} onNav={onNav} />
      <main className="flex-1 overflow-y-auto p-8 bg-[var(--bg)]">{children}</main>
    </div>
  );
}
