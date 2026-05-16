"use client";

import React, { ReactNode, InputHTMLAttributes, SelectHTMLAttributes } from "react";

// ── Button variants ────────────────────────────────────────────────────────────
interface BtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "danger" | "soft";
  size?: "sm" | "md";
}

export function Btn({ children, variant = "primary", size = "md", className = "", ...props }: BtnProps) {
  const base = "font-semibold rounded-lg cursor-pointer transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed";
  const sz = size === "sm" ? "px-3 py-1.5 text-sm" : "px-5 py-2.5 text-sm";
  const variants = {
    primary: "bg-[var(--accent)] text-[var(--bg)] hover:bg-[var(--accent2)]",
    danger:  "bg-[var(--danger)] text-white hover:opacity-90",
    soft:    "bg-[var(--bg3)] text-[var(--text)] hover:bg-[var(--border)]",
  };
  return (
    <button className={`${base} ${sz} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}

// ── Card ───────────────────────────────────────────────────────────────────────
export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`bg-[var(--card)] rounded-xl p-5 border border-[var(--border)] ${className}`}>
      {children}
    </div>
  );
}

// ── Form field ─────────────────────────────────────────────────────────────────
interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
}
export function Field({ label, className = "", ...props }: FieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs text-[var(--text-dim)] font-medium">{label}</label>
      <input
        className={`bg-[var(--bg3)] text-[var(--text)] rounded-lg px-3 py-2 text-sm border border-[var(--border)] 
          focus:outline-none focus:border-[var(--accent)] placeholder:text-[var(--text-dim)] ${className}`}
        {...props}
      />
    </div>
  );
}

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  children: ReactNode;
}
export function SelectField({ label, children, className = "", ...props }: SelectFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs text-[var(--text-dim)] font-medium">{label}</label>
      <select
        className={`bg-[var(--bg3)] text-[var(--text)] rounded-lg px-3 py-2 text-sm border border-[var(--border)]
          focus:outline-none focus:border-[var(--accent)] ${className}`}
        {...props}
      >
        {children}
      </select>
    </div>
  );
}

// ── Stat card ──────────────────────────────────────────────────────────────────
export function StatCard({ label, value, color = "var(--accent)" }: { label: string; value: ReactNode; color?: string }) {
  return (
    <div className="bg-[var(--card)] rounded-xl p-5 border border-[var(--border)] flex-1 min-w-[140px]">
      <div className="text-2xl font-bold" style={{ color }}>{value}</div>
      <div className="text-xs text-[var(--text-dim)] mt-1">{label}</div>
    </div>
  );
}

// ── Section header ─────────────────────────────────────────────────────────────
export function SectionHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-5">
      <h1 className="text-2xl font-bold text-[var(--text)]">{title}</h1>
      {subtitle && <p className="text-sm text-[var(--text-dim)] mt-1">{subtitle}</p>}
    </div>
  );
}

// ── Badge ──────────────────────────────────────────────────────────────────────
type BadgeColor = "accent" | "danger" | "success" | "dim" | "warning";
const badgeColors: Record<BadgeColor, string> = {
  accent:  "bg-[var(--accent)] text-[var(--bg)]",
  danger:  "bg-[var(--danger)] text-white",
  success: "bg-[var(--success)] text-[var(--bg)]",
  dim:     "bg-[var(--bg3)] text-[var(--text-dim)]",
  warning: "bg-[var(--warning)] text-[var(--bg)]",
};
export function Badge({ children, color = "dim" }: { children: ReactNode; color?: BadgeColor }) {
  return (
    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold ${badgeColors[color]}`}>
      {children}
    </span>
  );
}

// ── Status badge helper ────────────────────────────────────────────────────────
export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, BadgeColor> = {
    Active: "accent", Verified: "success", Paid: "success", Confirmed: "success",
    Completed: "accent", Approved: "success",
    Pending: "warning", Unread: "warning",
    Cancelled: "danger", Rejected: "danger", Suspended: "danger",
    Deactivated: "dim", Refunded: "dim", Read: "dim",
  };
  return <Badge color={map[status] ?? "dim"}>{status}</Badge>;
}

// ── Table ──────────────────────────────────────────────────────────────────────
export function Table({ headers, rows }: { headers: string[]; rows: (ReactNode[])[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-[var(--border)]">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[var(--bg2)]">
            {headers.map((h) => (
              <th key={h} className="px-4 py-3 text-left text-[var(--accent)] font-semibold whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={headers.length} className="text-center py-8 text-[var(--text-dim)]">
                No records found.
              </td>
            </tr>
          ) : (
            rows.map((row, i) => (
              <tr key={i} className={i % 2 === 0 ? "bg-[var(--row-even)]" : "bg-[var(--row-odd)]"}>
                {row.map((cell, j) => (
                  <td key={j} className="px-4 py-2.5 text-[var(--text)] whitespace-nowrap">
                    {cell}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

// ── Toast notification ─────────────────────────────────────────────────────────
export function Toast({ msg, ok, onClose }: { msg: string; ok: boolean; onClose: () => void }) {
  return (
    <div
      className={`fixed bottom-6 right-6 z-50 px-5 py-3 rounded-xl text-sm font-medium shadow-xl
        border flex items-center gap-3 animate-fade-in
        ${ok ? "bg-[var(--card)] border-[var(--success)] text-[var(--success)]"
             : "bg-[var(--card)] border-[var(--danger)] text-[var(--danger)]"}`}
    >
      <span>{ok ? "✅" : "❌"}</span>
      <span>{msg}</span>
      <button onClick={onClose} className="ml-2 opacity-60 hover:opacity-100 text-lg leading-none">×</button>
    </div>
  );
}

// ── Divider ────────────────────────────────────────────────────────────────────
export function Divider() {
  return <div className="h-px bg-[var(--border)] my-4" />;
}
