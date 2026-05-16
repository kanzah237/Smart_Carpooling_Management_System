"use client";

import React, { useState } from "react";
import { useAuth } from "../lib/authContext";
import { USERS, RIDES, BOOKINGS, PAYMENTS, DOCUMENTS, NOTIFICATIONS } from "../lib/mockData";
import { DashboardShell } from "../components/Sidebar";
import { SectionHeader, StatCard, Table, StatusBadge, Btn, Card, Toast } from "../components/ui";

const NAV = [
  { key: "home",        label: "Dashboard",       icon: "🏠" },
  { key: "users",       label: "All Users",        icon: "👥" },
  { key: "drivers",     label: "Drivers",          icon: "🚗" },
  { key: "verify",      label: "Verify Drivers",   icon: "✅" },
  { key: "rides",       label: "All Rides",        icon: "🛣️" },
  { key: "bookings",    label: "All Bookings",     icon: "📋" },
  { key: "docs",        label: "Documents",        icon: "📄" },
  { key: "revenue",     label: "Revenue",          icon: "💰" },
  { key: "notifications", label: "Notifications",  icon: "🔔" },
];

export default function AdminDashboard() {
  const [page, setPage] = useState("home");
  const [toast, setToast] = useState<{ ok: boolean; msg: string } | null>(null);
  const showToast = (ok: boolean, msg: string) => {
    setToast({ ok, msg });
    setTimeout(() => setToast(null), 3500);
  };

  const { user } = useAuth();
  const myNotifs = NOTIFICATIONS.filter((n) => n.receiver_id === user?.user_id);

  const totalRevenue = PAYMENTS.filter((p) => p.payment_status === "Paid").reduce((s, p) => s + p.amount, 0);
  const pendingVerif = USERS.filter((u) => u.role === "Driver" && u.verification_status === "Pending").length;

  function renderPage() {
    switch (page) {
      case "home":          return <AdminHome totalRevenue={totalRevenue} pendingVerif={pendingVerif} />;
      case "users":         return <AllUsers showToast={showToast} />;
      case "drivers":       return <AllDrivers showToast={showToast} />;
      case "verify":        return <VerifyDrivers showToast={showToast} />;
      case "rides":         return <AllRides />;
      case "bookings":      return <AllBookings />;
      case "docs":          return <AllDocuments showToast={showToast} />;
      case "revenue":       return <Revenue totalRevenue={totalRevenue} />;
      case "notifications": return <Notifs notifs={myNotifs} />;
      default: return null;
    }
  }

  return (
    <>
      <DashboardShell navItems={NAV} active={page} onNav={setPage}>
        {renderPage()}
      </DashboardShell>
      {toast && <Toast ok={toast.ok} msg={toast.msg} onClose={() => setToast(null)} />}
    </>
  );
}

function AdminHome({ totalRevenue, pendingVerif }: { totalRevenue: number; pendingVerif: number }) {
  return (
    <div>
      <SectionHeader title="Admin Dashboard 🛡️" subtitle="System overview" />
      <div className="flex flex-wrap gap-4 mb-8">
        <StatCard label="Total Users" value={USERS.length} />
        <StatCard label="Total Drivers" value={USERS.filter((u) => u.role === "Driver").length} color="var(--accent2)" />
        <StatCard label="Total Passengers" value={USERS.filter((u) => u.role === "Passenger").length} color="var(--soft)" />
        <StatCard label="Active Rides" value={RIDES.filter((r) => r.status === "Active").length} color="var(--success)" />
        <StatCard label="Total Bookings" value={BOOKINGS.length} color="var(--warning)" />
        <StatCard label="Total Revenue" value={`Rs. ${totalRevenue.toLocaleString()}`} color="var(--accent)" />
        <StatCard label="Pending Verif." value={pendingVerif} color="var(--danger)" />
      </div>
      {pendingVerif > 0 && (
        <div className="bg-[var(--card)] rounded-xl p-4 border border-[var(--danger)]">
          <p className="text-sm text-[var(--danger)] font-semibold">
            ⚠️ {pendingVerif} driver{pendingVerif > 1 ? "s" : ""} awaiting verification!
          </p>
        </div>
      )}
    </div>
  );
}

function AllUsers({ showToast }: any) {
  return (
    <div>
      <SectionHeader title="All Users 👥" />
      <Table
        headers={["ID", "Name", "Email", "Role", "Status", "Actions"]}
        rows={USERS.map((u) => [
          `#${u.user_id}`, u.fullname, u.email,
          <StatusBadge key="r" status={u.role} />,
          <StatusBadge key="s" status={u.account_status} />,
          <div key="a" className="flex gap-2">
            {u.account_status === "Active" ? (
              <Btn size="sm" variant="danger" onClick={() => showToast(true, `User #${u.user_id} suspended.`)}>Suspend</Btn>
            ) : (
              <Btn size="sm" onClick={() => showToast(true, `User #${u.user_id} reactivated.`)}>Reactivate</Btn>
            )}
          </div>,
        ])}
      />
    </div>
  );
}

function AllDrivers({ showToast }: any) {
  const drivers = USERS.filter((u) => u.role === "Driver");
  return (
    <div>
      <SectionHeader title="All Drivers 🚗" />
      <Table
        headers={["ID", "Name", "Email", "Phone", "Verification", "Account", "Actions"]}
        rows={drivers.map((d) => [
          `#${d.user_id}`, d.fullname, d.email, d.phone_no,
          <StatusBadge key="v" status={d.verification_status ?? "Pending"} />,
          <StatusBadge key="a" status={d.account_status} />,
          <Btn key="btn" size="sm" onClick={() => showToast(true, `Action taken on driver #${d.user_id}.`)}>Manage</Btn>,
        ])}
      />
    </div>
  );
}

function VerifyDrivers({ showToast }: any) {
  const pending = USERS.filter((u) => u.role === "Driver" && u.verification_status === "Pending");
  return (
    <div>
      <SectionHeader title="Verify Drivers ✅" subtitle="Review and approve pending driver accounts" />
      {pending.length === 0 ? (
        <p className="text-[var(--text-dim)]">No drivers pending verification.</p>
      ) : (
        <Table
          headers={["ID", "Name", "Email", "Phone", "Actions"]}
          rows={pending.map((d) => [
            `#${d.user_id}`, d.fullname, d.email, d.phone_no,
            <div key="a" className="flex gap-2">
              <Btn size="sm" onClick={() => showToast(true, `Driver ${d.fullname} verified! ✅`)}>✅ Verify</Btn>
              <Btn size="sm" variant="danger" onClick={() => showToast(false, `Driver ${d.fullname} rejected.`)}>Reject</Btn>
            </div>,
          ])}
        />
      )}
    </div>
  );
}

function AllRides() {
  return (
    <div>
      <SectionHeader title="All Rides 🛣️" />
      <Table
        headers={["ID", "Driver", "Route", "Departure", "Seats", "Fare", "Status"]}
        rows={RIDES.map((r) => [
          `#${r.ride_id}`, r.driver_name,
          `${r.origin} → ${r.destination}`, r.departure_time,
          `${r.available_seats}/${r.total_seats}`, `Rs. ${r.fare_per_seat}`,
          <StatusBadge key="s" status={r.status} />,
        ])}
      />
    </div>
  );
}

function AllBookings() {
  return (
    <div>
      <SectionHeader title="All Bookings 📋" />
      <Table
        headers={["ID", "Passenger", "Route", "Driver", "Fare", "Status", "Payment"]}
        rows={BOOKINGS.map((b) => [
          `#${b.booking_id}`, b.passenger_name,
          `${b.origin} → ${b.destination}`, b.driver_name,
          `Rs. ${b.fare_amount}`,
          <StatusBadge key="bs" status={b.booking_status} />,
          b.payment_status ? <StatusBadge key="ps" status={b.payment_status} /> : "—",
        ])}
      />
    </div>
  );
}

function AllDocuments({ showToast }: any) {
  return (
    <div>
      <SectionHeader title="Driver Documents 📄" subtitle="Review submitted documents" />
      <Table
        headers={["ID", "Driver", "Type", "Upload Date", "Status", "Actions"]}
        rows={DOCUMENTS.map((d) => [
          `#${d.document_id}`, d.driver_name, d.document_type, d.upload_date,
          <StatusBadge key="s" status={d.status} />,
          d.status === "Pending" ? (
            <div key="a" className="flex gap-2">
              <Btn size="sm" onClick={() => showToast(true, `Document #${d.document_id} approved!`)}>✅ Approve</Btn>
              <Btn size="sm" variant="danger" onClick={() => showToast(false, `Document #${d.document_id} rejected.`)}>Reject</Btn>
            </div>
          ) : "—",
        ])}
      />
    </div>
  );
}

function Revenue({ totalRevenue }: { totalRevenue: number }) {
  const byMethod: Record<string, number> = {};
  PAYMENTS.filter((p) => p.payment_status === "Paid").forEach((p) => {
    byMethod[p.payment_method] = (byMethod[p.payment_method] ?? 0) + p.amount;
  });

  return (
    <div>
      <SectionHeader title="Revenue 💰" subtitle="Payment analytics" />
      <div className="flex flex-wrap gap-4 mb-8">
        <StatCard label="Total Revenue" value={`Rs. ${totalRevenue.toLocaleString()}`} color="var(--accent)" />
        <StatCard label="Total Transactions" value={PAYMENTS.length} />
        <StatCard label="Paid" value={PAYMENTS.filter((p) => p.payment_status === "Paid").length} color="var(--success)" />
        <StatCard label="Refunded" value={PAYMENTS.filter((p) => p.payment_status === "Refunded").length} color="var(--danger)" />
      </div>
      <h2 className="text-lg font-bold text-[var(--text)] mb-3">Revenue by Method</h2>
      <Table
        headers={["Payment Method", "Total Revenue"]}
        rows={Object.entries(byMethod).map(([m, t]) => [m, `Rs. ${t.toLocaleString()}`])}
      />
    </div>
  );
}

function Notifs({ notifs }: any) {
  return (
    <div>
      <SectionHeader title="Notifications 🔔" />
      <div className="flex flex-col gap-3">
        {notifs.length === 0 && <p className="text-[var(--text-dim)]">No notifications.</p>}
        {notifs.map((n: any) => (
          <div key={n.notification_id} className={`rounded-xl p-4 border ${n.status === "Unread" ? "border-[var(--accent)] bg-[var(--card)]" : "border-[var(--border)] bg-[var(--bg2)]"}`}>
            <p className="text-sm text-[var(--text)]">{n.message}</p>
            <p className="text-xs text-[var(--text-dim)] mt-1">{n.sent_at} · {n.type}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
