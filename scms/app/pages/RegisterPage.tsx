"use client";

import React, { useState } from "react";
import { Btn, Field, SelectField, Card } from "../components/ui";

export default function RegisterPage({ onBack }: { onBack: () => void }) {
  const [role, setRole] = useState<"Passenger" | "Driver">("Passenger");
  const [form, setForm] = useState({
    fullname: "", email: "", phone_no: "", password: "",
    license_number: "", license_expiry: "", cnic: "",
    vehicle_model: "", license_plate: "",
  });
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  function set(key: string, val: string) {
    setForm((f) => ({ ...f, [key]: val }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Demo-only validation
    if (form.fullname.trim().length < 2) return setMsg({ ok: false, text: "Full name must be at least 2 characters." });
    if (!form.email.includes("@")) return setMsg({ ok: false, text: "Invalid email address." });
    if (form.password.length < 6) return setMsg({ ok: false, text: "Password must be at least 6 characters." });
    setMsg({ ok: true, text: `Registration successful! Welcome, ${form.fullname.split(" ")[0]} 🎉 (Connect an Oracle DB to persist data.)` });
  }

  return (
    <div className="min-h-screen bg-[var(--bg)] flex items-center justify-center px-6 py-10">
      <div className="w-full max-w-lg">
        <button onClick={onBack} className="text-sm text-[var(--text-dim)] hover:text-[var(--accent)] mb-4 flex items-center gap-1">
          ← Back to Login
        </button>

        <h1 className="text-2xl font-bold text-[var(--text)] mb-1">Create Account 🌸</h1>
        <p className="text-sm text-[var(--text-dim)] mb-6">Join the Smart Carpooling Management System</p>

        <Card>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Role selector */}
            <div className="flex gap-3 mb-2">
              {(["Passenger", "Driver"] as const).map((r) => (
                <button
                  key={r} type="button"
                  onClick={() => setRole(r)}
                  className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all border
                    ${role === r
                      ? "bg-[var(--accent)] text-[var(--bg)] border-[var(--accent)]"
                      : "bg-[var(--bg3)] text-[var(--text-dim)] border-[var(--border)] hover:border-[var(--accent)]"
                    }`}
                >
                  {r === "Driver" ? "🚗 Driver" : "👤 Passenger"}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Field label="Full Name" placeholder="Ahmed Khan" value={form.fullname}
                onChange={(e) => set("fullname", e.target.value)} required className="col-span-2" />
              <Field label="Email" type="email" placeholder="you@example.com" value={form.email}
                onChange={(e) => set("email", e.target.value)} required />
              <Field label="Phone" placeholder="03XX-XXXXXXX" value={form.phone_no}
                onChange={(e) => set("phone_no", e.target.value)} required />
              <Field label="Password" type="password" placeholder="••••••" value={form.password}
                onChange={(e) => set("password", e.target.value)} required className="col-span-2" />
            </div>

            {role === "Driver" && (
              <div className="grid grid-cols-2 gap-3 border-t border-[var(--border)] pt-4">
                <p className="col-span-2 text-xs text-[var(--accent)] font-semibold uppercase tracking-wide">Driver Details</p>
                <Field label="License Number" placeholder="LHR-123456" value={form.license_number}
                  onChange={(e) => set("license_number", e.target.value)} />
                <Field label="License Expiry" type="date" value={form.license_expiry}
                  onChange={(e) => set("license_expiry", e.target.value)} />
                <Field label="CNIC (13 digits)" placeholder="3310012345671" value={form.cnic}
                  onChange={(e) => set("cnic", e.target.value)} />
                <Field label="Vehicle Model" placeholder="Honda Civic 2022" value={form.vehicle_model}
                  onChange={(e) => set("vehicle_model", e.target.value)} />
                <Field label="License Plate" placeholder="LHR-1234" value={form.license_plate}
                  onChange={(e) => set("license_plate", e.target.value)} className="col-span-2" />
              </div>
            )}

            {msg && (
              <p className={`text-sm rounded-lg px-3 py-2 border ${msg.ok
                ? "text-[var(--success)] bg-[var(--card)] border-[var(--success)]"
                : "text-[var(--danger)] bg-[var(--card)] border-[var(--danger)]"}`}>
                {msg.ok ? "✅" : "❌"} {msg.text}
              </p>
            )}

            <Btn type="submit" className="w-full justify-center mt-1">Register</Btn>
          </form>
        </Card>
      </div>
    </div>
  );
}
