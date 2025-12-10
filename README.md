# Quick Connect – Web Frontend

Quick Connect is a full-stack service-connecting platform that helps users quickly find, contact, and book nearby helpers for everyday needs (repairs, cleaning, driving, home services, beauty, farming help, etc.).

This repo contains the **web frontend** – the User & Helper experience for browsing services, managing profiles, and handling bookings.

---

## 🚀 Features (Frontend)

- 🔍 **Service discovery** – Search helpers by name, service, rating, price, and location
- 📍 **Location-based results** – Set your location and see helpers near you
- 📅 **Bookings & Activity** – View upcoming, completed, and cancelled bookings
- 🧑‍🔧 **Worker dashboard** – Helpers can manage availability, services, rates, and bookings
- 🙍‍♀️ **Profile management** – Update profile, avatar, contact details, and services
- 🔐 **Auth integration** – Uses backend/Supabase auth via API routes
- 📱 **Mobile-first UI** – Responsive design optimized for phones first

---

## 🛠 Tech Stack

- **React + Vite**
- **TypeScript**
- **Tailwind CSS** + **shadcn/ui**
- **React Router**
- **Supabase client** (for storage/auth-backed APIs)
- Custom API client (`apiFetch`) to talk to backend / Vercel API routes

---

## 📦 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Create env file
cp .env.example .env.local
# then fill in:
# VITE_SUPABASE_URL=
# VITE_SUPABASE_ANON_KEY=
# (and any other frontend env vars)

# 3. Run dev server
npm run dev

# 4. Build for production
npm run build

# 5. Preview production build
npm run preview
```
