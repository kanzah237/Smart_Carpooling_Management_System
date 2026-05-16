"use client";

import React, { useState } from "react";
import { useAuth } from "../lib/authContext";
import { RIDES, BOOKINGS, PAYMENTS, NOTIFICATIONS, RATINGS } from "../lib/mockData";
import { DashboardShell } from "../components/Sidebar";
import { SectionHeader, StatCard, Table, StatusBadge, Btn, Card, Field, SelectField, Toast } from "../components/ui";

const NAV = [
  { key: "home",         label: "Home",            icon: "🏠" },
  { key: "search",       label: "Search Rides",     icon: "🔍" },
  { key: "bookings",     label: "My Bookings",      icon: "📋" },
  { key: "payments",     label: "Payments",         icon: "💳" },
  { key: "request",      label: "Post Request",     icon: "📤" },
  { key: "rate",         label: "Rate a Ride",      icon: "⭐" },
  { key: "ratings",      label: "My Ratings",       icon: "🌟" },
  { key: "notifications",label: "Notifications",    icon: "🔔" },
  { key: "profile",      label: "Profile",          icon: "👤" },
];

export default function PassengerDashboard() {
  const [page, setPage] = useState("home");
  const [toast, setToast] = useState<{ ok: boolean; msg: string } | null>(null);

  const showToast = (ok: boolean, msg: string) => {
    setToast({ ok, msg });
    setTimeout(() => setToast(null), 3500);
  };

  const { user } = useAuth();
  const myBookings   = BOOKINGS.filter((b) => b.passenger_id === user?.passenger_id);
  const myPayments   = PAYMENTS.filter((p) => p.payer_id === user?.user_id);
  const myNotifs     = NOTIFICATIONS.filter((n) => n.receiver_id === user?.user_id);
  const myRatings    = RATINGS.filter((r) => r.ratee_id === user?.user_id);
  const pendingPay   = myBookings.filter((b) => b.booking_status === "Confirmed" && b.payment_status !== "Paid");

  function renderPage() {
    switch (page) {
      case "home":          return <PassHome myBookings={myBookings} pendingPay={pendingPay} user={user} />;
      case "search":        return <SearchRides showToast={showToast} />;
      case "bookings":      return <MyBookings bookings={myBookings} showToast={showToast} />;
      case "payments":      return <Payments payments={myPayments} pending={pendingPay} showToast={showToast} />;
      case "request":       return <PostRequest showToast={showToast} />;
      case "rate":          return <RateRide bookings={myBookings} showToast={showToast} />;
      case "ratings":       return <MyRatings ratings={myRatings} />;
      case "notifications": return <Notifs notifs={myNotifs} />;
      case "profile":       return <PassProfile user={user} showToast={showToast} />;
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

function PassHome({ myBookings, pendingPay, user }: any) {
  const confirmed  = myBookings.filter((b: any) => b.booking_status === "Confirmed").length;
  const completed  = myBookings.filter((b: any) => b.booking_status === "Completed").length;
  return (
    <div>
      <SectionHeader title={`Welcome, ${user?.fullname?.split(" ")[0]} 🌸`} subtitle="Your carpooling dashboard" />
      <div className="flex flex-wrap gap-4 mb-6">
        <StatCard label="Active Bookings" value={confirmed} />
        <StatCard label="Completed Rides" value={completed} color="var(--success)" />
        <StatCard label="Pending Payments" value={pendingPay.length} color="var(--warning)" />
        <StatCard label="My Rating" value={`⭐ ${user?.rating ?? 5.0}`} color="var(--soft)" />
      </div>
      {pendingPay.length > 0 && (
        <div className="bg-[var(--card)] rounded-xl p-4 border border-[var(--warning)]">
          <p className="text-sm text-[var(--warning)] font-semibold">
            💳 You have {pendingPay.length} pending payment{pendingPay.length > 1 ? "s" : ""}! Go to Payments to complete.
          </p>
        </div>
      )}
    </div>
  );
}

function SearchRides({ showToast }: any) {
  const [form, setForm] = useState({ origin: "", destination: "", date: "", seats: "1", rideType: "" });
  const [results, setResults] = useState(RIDES.filter((r) => r.status === "Active"));
  const [pickup, setPickup] = useState<Record<number, string>>({});

  function search(e: React.FormEvent) {
    e.preventDefault();
    let r = RIDES.filter((r) => r.status === "Active");
    if (form.origin) r = r.filter((x) => x.origin.toLowerCase().includes(form.origin.toLowerCase()));
    if (form.destination) r = r.filter((x) => x.destination.toLowerCase().includes(form.destination.toLowerCase()));
    if (form.rideType) r = r.filter((x) => x.ride_type === form.rideType);
    setResults(r);
  }

  function book(rideId: number) {
    const p = pickup[rideId];
    if (!p) return showToast(false, "Please enter a pickup point first.");
    showToast(true, `Booking requested for ride #${rideId} at ${p}! (Connect Oracle DB to persist.)`);
  }

  return (
    <div>
      <SectionHeader title="Search Rides 🔍" subtitle="Find available rides" />
      <Card className="mb-6">
        <form onSubmit={search} className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <Field label="From" placeholder="Faisalabad" value={form.origin} onChange={(e) => setForm((f) => ({ ...f, origin: e.target.value }))} />
          <Field label="To" placeholder="Lahore" value={form.destination} onChange={(e) => setForm((f) => ({ ...f, destination: e.target.value }))} />
          <SelectField label="Min Seats" value={form.seats} onChange={(e) => setForm((f) => ({ ...f, seats: e.target.value }))}>
            {[1,2,3,4].map((n) => <option key={n}>{n}</option>)}
          </SelectField>
          <SelectField label="Ride Type" value={form.rideType} onChange={(e) => setForm((f) => ({ ...f, rideType: e.target.value }))}>
            <option value="">All</option>
            <option>Regular</option>
            <option>Ladies Only</option>
          </SelectField>
          <div className="col-span-2 md:col-span-4">
            <Btn type="submit">Search</Btn>
          </div>
        </form>
      </Card>

      <div className="flex flex-col gap-3">
        {results.length === 0 && <p className="text-[var(--text-dim)]">No rides found.</p>}
        {results.map((r) => (
          <div key={r.ride_id} className="bg-[var(--card)] rounded-xl p-4 border border-[var(--border)] flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-bold text-[var(--text)]">{r.origin} → {r.destination}</span>
                <StatusBadge status={r.ride_type} />
              </div>
              <p className="text-xs text-[var(--text-dim)]">🕐 {r.departure_time} · 💺 {r.available_seats} seats · 🚗 {r.vehicle_model ?? "N/A"}</p>
              <p className="text-xs text-[var(--text-dim)] mt-0.5">Driver: {r.driver_name} · Rs. {r.fare_per_seat}/seat</p>
            </div>
            <div className="flex items-end gap-2">
              <Field
                label="Pickup Point"
                placeholder="e.g. GT Road"
                value={pickup[r.ride_id] ?? ""}
                onChange={(e) => setPickup((p) => ({ ...p, [r.ride_id]: e.target.value }))}
                className="w-40"
              />
              <Btn onClick={() => book(r.ride_id)} className="mb-0.5">Book</Btn>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MyBookings({ bookings, showToast }: any) {
  return (
    <div>
      <SectionHeader title="My Bookings 📋" />
      <Table
        headers={["ID", "Route", "Driver", "Departure", "Fare", "Status", "Payment", "Action"]}
        rows={bookings.map((b: any) => [
          `#${b.booking_id}`,
          `${b.origin} → ${b.destination}`,
          b.driver_name,
          b.departure_time,
          `Rs. ${b.fare_amount}`,
          <StatusBadge key="bs" status={b.booking_status} />,
          b.payment_status ? <StatusBadge key="ps" status={b.payment_status} /> : "—",
          b.booking_status === "Confirmed" ? (
            <Btn key="c" size="sm" variant="danger" onClick={() => showToast(false, `Booking #${b.booking_id} cancellation requested.`)}>
              Cancel
            </Btn>
          ) : "—",
        ])}
      />
    </div>
  );
}

function Payments({ payments, pending, showToast }: any) {
  const [method, setMethod] = useState("JazzCash");
  return (
    <div>
      <SectionHeader title="Payments 💳" />
      {pending.length > 0 && (
        <div className="mb-6">
          <h2 className="text-lg font-bold text-[var(--text)] mb-3">Pending Payments</h2>
          <div className="flex flex-col gap-3">
            {pending.map((b: any) => (
              <div key={b.booking_id} className="bg-[var(--card)] rounded-xl p-4 border border-[var(--warning)] flex items-center justify-between">
                <div>
                  <p className="font-semibold">{b.origin} → {b.destination}</p>
                  <p className="text-xs text-[var(--text-dim)]">Booking #{b.booking_id} · Rs. {b.fare_amount}</p>
                </div>
                <div className="flex items-center gap-3">
                  <SelectField label="" value={method} onChange={(e) => setMethod(e.target.value)}>
                    {["JazzCash","EasyPaisa","Bank Transfer","Cash"].map((m) => <option key={m}>{m}</option>)}
                  </SelectField>
                  <Btn onClick={() => showToast(true, `Payment of Rs. ${b.fare_amount} via ${method} processed! (Connect Oracle to persist.)`)}>
                    Pay Now
                  </Btn>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      <h2 className="text-lg font-bold text-[var(--text)] mb-3">Payment History</h2>
      <Table
        headers={["ID", "Route", "Amount", "Method", "Status", "Date"]}
        rows={payments.map((p: any) => [
          `#${p.payment_id}`,
          `${p.origin} → ${p.destination}`,
          `Rs. ${p.amount}`,
          p.payment_method,
          <StatusBadge key="s" status={p.payment_status} />,
          p.created_at,
        ])}
      />
    </div>
  );
}

function PostRequest({ showToast }: any) {
  const [form, setForm] = useState({ origin: "", destination: "", date: "", time: "", seats: "1" });
  const set = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));
  return (
    <div>
      <SectionHeader title="Post Ride Request 📤" subtitle="Post a request when no ride is available" />
      <Card className="max-w-md">
        <form onSubmit={(e) => {
          e.preventDefault();
          showToast(true, `Ride request posted! Drivers will be notified. (Connect Oracle DB to persist.)`);
          setForm({ origin: "", destination: "", date: "", time: "", seats: "1" });
        }} className="grid grid-cols-2 gap-4">
          <Field label="From" placeholder="Rawalpindi" value={form.origin} onChange={(e) => set("origin", e.target.value)} required />
          <Field label="To" placeholder="Faisalabad" value={form.destination} onChange={(e) => set("destination", e.target.value)} required />
          <Field label="Date" type="date" value={form.date} onChange={(e) => set("date", e.target.value)} required />
          <Field label="Time" type="time" value={form.time} onChange={(e) => set("time", e.target.value)} required />
          <SelectField label="Seats Needed" value={form.seats} onChange={(e) => set("seats", e.target.value)}>
            {[1,2,3,4].map((n) => <option key={n}>{n}</option>)}
          </SelectField>
          <div className="flex items-end">
            <Btn type="submit" className="w-full justify-center">Post Request</Btn>
          </div>
        </form>
      </Card>
    </div>
  );
}

function RateRide({ bookings, showToast }: any) {
  const completed = bookings.filter((b: any) => b.booking_status === "Completed");
  const [score, setScore] = useState(5);
  const [comment, setComment] = useState("");
  const [selected, setSelected] = useState<number | null>(null);
  return (
    <div>
      <SectionHeader title="Rate a Ride ⭐" />
      {completed.length === 0 ? (
        <p className="text-[var(--text-dim)]">No completed rides to rate yet.</p>
      ) : (
        <Card className="max-w-sm">
          <div className="flex flex-col gap-4">
            <SelectField label="Select Completed Ride" value={selected ?? ""} onChange={(e) => setSelected(Number(e.target.value))}>
              <option value="">-- Choose --</option>
              {completed.map((b: any) => <option key={b.booking_id} value={b.booking_id}>#{b.booking_id} — {b.origin} → {b.destination}</option>)}
            </SelectField>
            <div className="flex flex-col gap-1">
              <label className="text-xs text-[var(--text-dim)] font-medium">Score (1-5)</label>
              <div className="flex gap-2">
                {[1,2,3,4,5].map((n) => (
                  <button key={n} type="button" onClick={() => setScore(n)}
                    className={`text-2xl transition-all ${n <= score ? "opacity-100" : "opacity-30"}`}>⭐</button>
                ))}
              </div>
            </div>
            <Field label="Comment (optional)" placeholder="Great driver!" value={comment} onChange={(e) => setComment(e.target.value)} />
            <Btn onClick={() => {
              if (!selected) return showToast(false, "Please select a ride.");
              showToast(true, `Rating of ${score}⭐ submitted! (Connect Oracle DB to persist.)`);
            }}>Submit Rating</Btn>
          </div>
        </Card>
      )}
    </div>
  );
}

function MyRatings({ ratings }: any) {
  return (
    <div>
      <SectionHeader title="My Ratings 🌟" />
      <Table
        headers={["Score", "Comment", "From", "Date"]}
        rows={ratings.map((r: any) => [
          `${"⭐".repeat(r.score)} (${r.score}/5)`, r.comment_text || "—", r.rater_name, r.created_at,
        ])}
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

function PassProfile({ user, showToast }: any) {
  const [phone, setPhone] = useState(user?.phone_no ?? "");
  const [payment, setPayment] = useState(user?.preferred_payment_method ?? "JazzCash");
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
            </div>
          </div>
          <Field label="Phone Number" value={phone} onChange={(e) => setPhone(e.target.value)} />
          <SelectField label="Preferred Payment" value={payment} onChange={(e) => setPayment(e.target.value)}>
            {["JazzCash","EasyPaisa","Bank Transfer","Cash"].map((m) => <option key={m}>{m}</option>)}
          </SelectField>
          <Btn onClick={() => showToast(true, "Profile updated successfully.")}>Save Changes</Btn>
        </div>
      </Card>
    </div>
  );
}
