"use client";

import { useState } from "react";
import { useAuth } from "./lib/authContext";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DriverDashboard from "./pages/DriverDashboard";
import PassengerDashboard from "./pages/PassengerDashboard";
import AdminDashboard from "./pages/AdminDashboard";

export default function Home() {
  const { user } = useAuth();
  const [view, setView] = useState<"login" | "register">("login");

  if (user) {
    if (user.role === "Admin")     return <AdminDashboard />;
    if (user.role === "Driver")    return <DriverDashboard />;
    return <PassengerDashboard />;
  }

  if (view === "register") return <RegisterPage onBack={() => setView("login")} />;
  return <LoginPage onRegister={() => setView("register")} />;
}
