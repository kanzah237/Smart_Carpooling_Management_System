# 🌸 Smart Carpooling Management System (SCMS)

A full-featured carpooling web application — Vercel-deployable frontend converted from the original Python/tkinter + Oracle desktop app.

## Deploy to Vercel (3 steps)

1. **Push to GitHub**
   ```bash
   git init && git add . && git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/scms.git
   git push -u origin main
   ```

2. **Import on Vercel**  
   Go to [vercel.com/new](https://vercel.com/new) → Import your GitHub repo → Click **Deploy**. Done.

3. **That's it.** No environment variables needed for the demo.

---

## Connecting a Real Database

The demo runs entirely on mock data (`app/lib/mockData.ts`).  
To connect a live Oracle or PostgreSQL database:

1. Add a **Next.js API route** in `app/api/` for each operation.
2. Replace the mock calls in each dashboard page with `fetch('/api/...')`.
3. Set `DATABASE_URL` (or Oracle DSN) as a **Vercel Environment Variable**.
4. Use `oracledb` (needs a Lambda layer) or migrate to **PostgreSQL** with `pg` / Prisma.

> **Recommended:** Migrate from Oracle to PostgreSQL (Vercel Postgres or Neon) — it's natively supported with zero extra config.

---

## Project Structure

```
app/
├── lib/
│   ├── mockData.ts       ← All seed data (replaces Oracle DB for demo)
│   └── authContext.tsx   ← Session management (React context)
├── components/
│   ├── ui.tsx            ← Reusable widgets (Button, Card, Table, etc.)
│   └── Sidebar.tsx       ← Navigation sidebar + dashboard shell
├── pages/
│   ├── LoginPage.tsx     ← auth.login_user()
│   ├── RegisterPage.tsx  ← auth.register_user()
│   ├── DriverDashboard.tsx    ← ride.*, booking.*, document.*, rating.*
│   ├── PassengerDashboard.tsx ← booking.*, payment.*, rating.*
│   └── AdminDashboard.tsx     ← admin.*, document.*
├── layout.tsx
├── page.tsx              ← Router: login → correct dashboard by role
└── globals.css           ← Rose/pink theme (matches theme.py)
```

## Demo Credentials

| Role      | Email                | Password   |
|-----------|----------------------|------------|
| Admin     | admin@scms.pk        | admin123   |
| Driver    | driver@scms.pk       | driver123  |
| Passenger | passenger@scms.pk    | pass123    |

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS + CSS variables (rose/pink theme from `theme.py`)
- **State:** React Context (auth session)
- **Data:** Mock data store (`mockData.ts`) — plug in Oracle/PostgreSQL API routes to go live

## Original Python Modules → Web Equivalents

| Python Module   | Web Equivalent                     |
|-----------------|------------------------------------|
| `theme.py`      | `globals.css` CSS variables        |
| `widgets.py`    | `components/ui.tsx`                |
| `main.py`       | `page.tsx` + dashboard pages       |
| `auth.py`       | `lib/authContext.tsx`              |
| `ride.py`       | `pages/DriverDashboard.tsx`        |
| `booking.py`    | `pages/PassengerDashboard.tsx`     |
| `payment.py`    | `pages/PassengerDashboard.tsx`     |
| `admin.py`      | `pages/AdminDashboard.tsx`         |
| `document.py`   | Both dashboards                    |
| `notification.py` | Notifications panels             |
| `rating.py`     | Rate panel in both dashboards      |
| `database.py`   | `lib/mockData.ts`                  |
