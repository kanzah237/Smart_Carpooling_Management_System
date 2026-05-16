"use client";

import React, { useState } from "react";
import { useAuth } from "../lib/authContext";
import { DEMO_CREDS } from "../lib/mockData";
import { Btn, Field } from "../components/ui";

export default function LoginPage({ onRegister }: { onRegister: () => void }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setTimeout(() => {
      const { ok, msg } = login(email, password);
      if (!ok) setError(msg);
      setLoading(false);
    }, 400);
  }

  function fillDemo(email: string, password: string) {
    setEmail(email);
    setPassword(password);
    setError("");
  }

  return (
    <div className="min-h-screen flex bg-[var(--bg)]">
      {/* Hero panel */}
      <div className="hidden md:flex flex-col items-center justify-center w-96 bg-[var(--bg2)] border-r border-[var(--border)]">
        <div className="text-8xl mb-4">🌸</div>
        <h1 className="text-3xl font-bold text-[var(--text)] mb-1">CarpoolSys</h1>
        <p className="text-[var(--text-dim)] text-sm mb-6">Smart Carpooling Management System</p>
        <div className="flex gap-3 text-xs text-[var(--accent2)]">
          <span>✦ Safe</span><span>✦ Cute</span><span>✦ Reliable</span>
        </div>
        <p className="absolute bottom-6 text-xs text-[var(--text-dim)]">FAST-NUCES · Faisalabad</p>
      </div>

      {/* Form */}
      <div className="flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-sm">
          <h2 className="text-2xl font-bold text-[var(--text)] mb-1">Welcome back 🌸</h2>
          <p className="text-sm text-[var(--text-dim)] mb-6">Sign in to your account</p>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <Field
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              required
            />
            <Field
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />

            {error && (
              <p className="text-sm text-[var(--danger)] bg-[var(--card)] rounded-lg px-3 py-2 border border-[var(--danger)]">
                ❌ {error}
              </p>
            )}

            <Btn type="submit" disabled={loading} className="w-full justify-center mt-1">
              {loading ? "Signing in…" : "Sign In"}
            </Btn>
          </form>

          <button
            onClick={onRegister}
            className="mt-4 w-full text-center text-sm text-[var(--text-dim)] hover:text-[var(--accent)] transition-colors"
          >
            Don&apos;t have an account? <span className="text-[var(--accent)]">Register</span>
          </button>

          {/* Demo credentials */}
          <div className="mt-6 border border-[var(--border)] rounded-xl p-4">
            <p className="text-xs text-[var(--text-dim)] font-semibold mb-3 uppercase tracking-wide">
              Demo Accounts
            </p>
            <div className="flex flex-col gap-2">
              {DEMO_CREDS.map((c) => (
                <button
                  key={c.role}
                  onClick={() => fillDemo(c.email, c.password)}
                  className="flex items-center justify-between text-xs bg-[var(--bg3)] hover:bg-[var(--border)] rounded-lg px-3 py-2 transition-all"
                >
                  <span className="text-[var(--accent)] font-semibold">{c.role}</span>
                  <span className="text-[var(--text-dim)]">{c.email}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
