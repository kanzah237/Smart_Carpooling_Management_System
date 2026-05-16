"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";
import { User, USERS } from "./mockData";

interface AuthCtx {
  user: User | null;
  login: (email: string, password: string) => { ok: boolean; msg: string };
  logout: () => void;
}

const AuthContext = createContext<AuthCtx | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  function login(email: string, password: string) {
    const found = USERS.find(
      (u) => u.email === email.trim() && u.password === password
    );
    if (!found) return { ok: false, msg: "Incorrect email or password." };
    if (found.account_status !== "Active")
      return { ok: false, msg: `Account is ${found.account_status}. Contact support.` };
    setUser(found);
    return { ok: true, msg: "Login successful 🌸" };
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside AuthProvider");
  return ctx;
}
