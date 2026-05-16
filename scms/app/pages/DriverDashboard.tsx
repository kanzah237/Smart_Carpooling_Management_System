"use client";

import React, { useState } from "react";
import { useAuth } from "../lib/authContext";
import { RIDES, BOOKINGS, DOCUMENTS, NOTIFICATIONS, RATINGS } from "../lib/mockData";
import { DashboardShell } from "../components/Sidebar";
import { SectionHeader, StatCard, Table, StatusBadge, Btn, Card, Field, SelectField, Toast } from "../components/ui";

const NAV = [
  { key: "home",      label: "Home",           icon: "🏠" },
  { key: "create",    label: "Create Ride",     icon: "🚗" },
  { key: "rides",     label: "My Rides",        icon: "📋" },
  { key: "requests",  label: "Ride Requests",   icon: "📨" },
  { key: "docs",      label: "My Documents",    icon: "📄" },
  { key: "ratings",   label: "My Ratings",      icon: "⭐" },
  { key: "notifications", label: "Notifications", icon: "🔔" },
  { key: "profile",   label: "Profile",         icon: "👤" },
];

export default function DriverDashboard() {
  const [page, setPage] = useState("home");
  const [toast, setToast] = useState<{ ok: boolean; msg: string } | null>(null);

  const showToast = (ok: boolean, msg: string) => {
    setToast({ ok, msg });
    setTimeout(() => setToast(null), 3500);
  };

  const { user } = useAuth();
  const myRides    = RIDES.filter((r) => r.driver_id === user?.driver_id);
  const myRequests = BOOKINGS.filter((b) =>
    myRides.some((r) => r.ride_id === b.ride_id) && b.booking_status === "Pending"
  );
  const myDocs     = DOCUMENTS.filter((d) => d.driver_id === user?.driver_id);
  const myRatings  = RATINGS.filter((r) => r.ratee_id === user?.user_id);
  const myNotifs   = NOTIFICATIONS.filter((n) => n.receiver_id === user?.user_id);

  function renderPage() {
    switch (page) {
      case "home": return <DriverHome myRides={myRides} myRequests={myRequests} user={user} />;
      case "create": return <CreateRide showToast={showToast} />;
      case "rides": return <MyRides rides={myRides} showToast={showToast} />;
      case "requests": return <Requests requests={myRequests} showToast={showToast} />;
      case "docs": return <DriverDocs docs={myDocs} showToast={showToast} />;
      case "ratings": return <MyRatings ratings={myRatings} />;
      case "notifications": return <Notifications notifs={myNotifs} />;
      case "profile": return <DriverProfile user={user} showToast={showToast} />;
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

// ── Home panel ────────────────────────────────────────────────────────────────
function DriverHome({ myRides, myRequests, user }: { myRides: typeof RIDES; myRequests: typeof BOOKINGS; user: any }) {
  const activeRides = myRides.filter((r) => r.status === "Active").length;
  const completedRides = myRides.filter((r) => r.status === "Completed").length;
  return (
    <div>
      <SectionHeader
        title={`Welcome, ${user?.fullname?.split(" ")[0]} 🚗`}
        subtitle={`Verification: ${user?.verification_status ?? "Pending"}`}
      />
      <div className="flex flex-wrap gap-4 mb-8">
        <StatCard label="Active Rides" value={activeRides} color="var(--accent)" />
        <StatCard label="Completed Rides" value={completedRides} color="var(--success)" />
        <StatCard label="Pending Requests" value={myRequests.length} color="var(--warning)" />
        <StatCard label="My Rating" value={`⭐ ${user?.rating ?? 5.0}`} color="var(--soft)" />
      </div>
      {myRequests.length > 0 && (
        <div className="bg-[var(--card)] rounded-xl p-4 border border-[var(--warning)]">
          <p className="text-sm text-[var(--warning)] font-semibold">
            📨 You have {myRequests.length} pending booking request{myRequests.length > 1 ? "s" : ""}!
          </p>
        </div>
      )}
    </div>
  );
}

// ── Create ride ────────────────────────────────────────────────────────────────
function CreateRide({ showToast }: { showToast: (ok: boolean, msg: string) => void }) {
  const { user } = useAuth();
  const [form, setForm] = useState({ origin: "", destination: "", date: "", time: "", seats: "3", rideType: "Regular", fare: "" });
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (user?.verification_status !== "Verified") {
      return showToast(false, "Your account is not yet verified by admin.");
    }
    if (!form.origin || !form.destination) return showToast(false, "Origin and destination are required.");
    showToast(true, `Ride created: ${form.origin} → ${form.destination} on ${form.date} (connect Oracle DB to persist).`);
    setForm({ origin: "", destination: "", date: "", time: "", seats: "3", rideType: "Regular", fare: "" });
  }

  return (
    <div>
      <SectionHeader title="Create Ride 🚗" subtitle="Offer a ride to passengers" />
      <Card className="max-w-lg">
        <form onSubmit={submit} className="grid grid-cols-2 gap-4">
          <Field label="Origin" placeholder="Faisalabad" value={form.origin} onChange={(e) => set("origin", e.target.value)} required />
          <Field label="Destination" placeholder="Lahore" value={form.destination} onChange={(e) => set("destination", e.target.value)} required />
          <Field label="Date" type="date" value={form.date} onChange={(e) => set("date", e.target.value)} required />
          <Field label="Time (HH:MM)" type="time" value={form.time} onChange={(e) => set("time", e.target.value)} required />
          <SelectField label="Available Seats" value={form.seats} onChange={(e) => set("seats", e.target.value)}>
            {[1,2,3,4,5,6,7].map((n) => <option key={n}>{n}</option>)}
          </SelectField>
          <SelectField label="Ride Type" value={form.rideType} onChange={(e) => set("rideType", e.target.value)}>
            <option>Regular</option>
            <option>Ladies Only</option>
          </SelectField>
          <Field label="Fare per Seat (Rs.)" placeholder="Auto-calculated" value={form.fare} onChange={(e) => set("fare", e.target.value)} className="col-span-2" />
          <div className="col-span-2">
            <Btn type="submit" className="w-full justify-center">Create Ride</Btn>
          </div>
        </form>
      </Card>
    </div>
  );
}

// ── My rides ──────────────────────────────────────────────────────────────────
function MyRides({ rides, showToast }: { rides: typeof RIDES; showToast: (ok: boolean, msg: string) => void }) {
  return (
    <div>
      <SectionHeader title="My Rides 📋" subtitle="All rides you have created" />
      <Table
        headers={["ID", "Route", "Departure", "Seats", "Fare", "Type", "Status", "Actions"]}
        rows={rides.map((r) => [
          `#${r.ride_id}`,
          `${r.origin} → ${r.destination}`,
          r.departure_time,
          `${r.available_seats}/${r.total_seats}`,
          `Rs. ${r.fare_per_seat}`,
          r.ride_type,
          <StatusBadge key="s" status={r.status} />,
          r.status === "Active" ? (
            <div className="flex gap-2">
              <Btn size="sm" onClick={() => showToast(true, `Ride #${r.ride_id} completed!`)}>✅ Complete</Btn>
              <Btn size="sm" variant="danger" onClick={() => showToast(false, `Ride #${r.ride_id} cancelled.`)}>Cancel</Btn>
            </div>
          ) : "—",
        ])}
      />
    </div>
  );
}

// ── Requests ──────────────────────────────────────────────────────────────────
function Requests({ requests, showToast }: { requests: typeof BOOKINGS; showToast: (ok: boolean, msg: string) => void }) {
  return (
    <div>
      <SectionHeader title="Ride Requests 📨" subtitle="Pending booking requests from passengers" />
      {requests.length === 0 ? (
        <p className="text-[var(--text-dim)]">No pending requests.</p>
      ) : (
        <Table
          headers={["Booking", "Passenger", "Route", "Pickup", "Fare", "Actions"]}
          rows={requests.map((b) => [
            `#${b.booking_id}`,
            b.passenger_name,
            `${b.origin} → ${b.destination}`,
            b.pickup_point,
            `Rs. ${b.fare_amount}`,
            <div key="a" className="flex gap-2">
              <Btn size="sm" onClick={() => showToast(true, `Booking #${b.booking_id} accepted!`)}>✅ Accept</Btn>
              <Btn size="sm" variant="danger" onClick={() => showToast(false, `Booking #${b.booking_id} rejected.`)}>Reject</Btn>
            </div>,
          ])}
        />
      )}
    </div>
  );
}

// ── Documents ─────────────────────────────────────────────────────────────────
function DriverDocs({ docs, showToast }: { docs: typeof DOCUMENTS; showToast: (ok: boolean, msg: string) => void }) {
  const [docType, setDocType] = useState("Driving Licence");
  const [fileUrl, setFileUrl] = useState("");

  return (
    <div>
      <SectionHeader title="My Documents 📄" subtitle="Upload documents for admin verification" />
      <Card className="max-w-sm mb-6">
        <div className="flex flex-col gap-3">
          <SelectField label="Document Type" value={docType} onChange={(e) => setDocType(e.target.value)}>
            <option>Driving Licence</option>
            <option>CNIC</option>
            <option>Vehicle Registration</option>
          </SelectField>
          <Field label="File Path / URL" placeholder="/path/to/document.pdf" value={fileUrl} onChange={(e) => setFileUrl(e.target.value)} />
          <Btn onClick={() => { showToast(true, `Document '${docType}' submitted for review.`); setFileUrl(""); }}>
            Upload Document
          </Btn>
        </div>
      </Card>
      <Table
        headers={["ID", "Type", "Upload Date", "Status"]}
        rows={docs.map((d) => [
          `#${d.document_id}`, d.document_type, d.upload_date, <StatusBadge key="s" status={d.status} />,
        ])}
      />
    </div>
  );
}

// ── Ratings ───────────────────────────────────────────────────────────────────
function MyRatings({ ratings }: { ratings: typeof RATINGS }) {
  return (
    <div>
      <SectionHeader title="My Ratings ⭐" subtitle="Ratings received from passengers" />
      <Table
        headers={["Rating", "Score", "Comment", "From", "Date"]}
        rows={ratings.map((r) => [
          `#${r.rating_id}`,
          `${"⭐".repeat(r.score)} (${r.score}/5)`,
          r.comment_text || "—",
          r.rater_name,
          r.created_at,
        ])}
      />
    </div>
  );
}

// ── Notifications ─────────────────────────────────────────────────────────────
function Notifications({ notifs }: { notifs: typeof NOTIFICATIONS }) {
  return (
    <div>
      <SectionHeader title="Notifications 🔔" />
      <div className="flex flex-col gap-3">
        {notifs.length === 0 && <p className="text-[var(--text-dim)]">No notifications.</p>}
        {notifs.map((n) => (
          <div key={n.notification_id} className={`rounded-xl p-4 border ${n.status === "Unread" ? "border-[var(--accent)] bg-[var(--card)]" : "border-[var(--border)] bg-[var(--bg2)]"}`}>
            <div className="flex items-start justify-between gap-4">
              <p className="text-sm text-[var(--text)]">{n.message}</p>
              <StatusBadge status={n.status} />
            </div>
            <p className="text-xs text-[var(--text-dim)] mt-1">{n.sent_at} · {n.type}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Profile ───────────────────────────────────────────────────────────────────
function DriverProfile({ user, showToast }: { user: any; showToast: (ok: boolean, msg: string) => void }) {
  const [phone, setPhone] = useState(user?.phone_no ?? "");
  return (
    <div>
      <SectionHeader title="Profile 👤" />
      <Card className="max-w-sm">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-[var(--accent)] flex items-center justify-center text-[var(--bg)] font-bold text-2xl">
              {user?.fullname?.[0]}
            </div>
            <div>
              <p className="font-bold text-[var(--text)]">{user?.fullname}</p>
              <p className="text-xs text-[var(--text-dim)]">{user?.email}</p>
              <StatusBadge status={user?.verification_status ?? "Pending"} />
            </div>
          </div>
          <Field label="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <Btn onClick={() => showToast(true, "Profile updated successfully.")}>Save Changes</Btn>
        </div>
      </Card>
    </div>
  );
}
