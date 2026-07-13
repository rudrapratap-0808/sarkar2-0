# Sarkar2.0 — Phase 1 MVP Plan

This is a very large platform. I'll build it in phases. **Phase 1 (this turn)** lays the design system, homepage, auth, and worker registration/approval. Later phases add store, bookings, AI chat, admin dashboard.

## Phase 1 scope (this turn)

**Design system**
- Black background, Instrument Serif (Google Fonts via `<link>` in root head), `.liquid-glass` utility, red accent (#E53935) reserved for CTAs.
- Tokens in `src/styles.css` (oklch).

**Backend (Lovable Cloud)**
- Enable Cloud.
- Tables: `profiles`, `user_roles` (enum: admin, customer, worker), `worker_profiles` (status: pending/approved/rejected/suspended), `worker_categories`, `up_districts`, `up_cities`, `up_areas`, `worker_reports`.
- RLS: public can read only approved workers; workers manage own row; admin via `has_role()` security-definer.
- Seed a starter set of UP districts/cities and ~20 worker categories.
- Auth trigger auto-creates profile + assigns 'customer' role on signup.

**Frontend (TanStack routes)**
- `/` — Hero (Asme-style dark video hero adapted for Sarkar2.0), tagline (fixed Hindi, never translated), search-by-district/city/area/category, categories grid, store teaser (Electrical + Electronics), footer.
- `/auth` — email/password + Google (customer signup by default).
- `/workers` — browse/filter approved workers.
- `/workers/$id` — worker profile (call/whatsapp/report).
- `/register-worker` — worker application form (goes to pending).
- `/_authenticated/dashboard` — customer dashboard shell.
- `/_authenticated/admin` — admin-only worker approval queue (gated by `has_role('admin')`).
- Header with logo placeholder (user uploads later), language toggle (EN/HI stub — full i18n Phase 2), dark theme default.

**Deferred to later phases**
- Full booking flow, reviews, favourites, store products & checkout, AI chat assistant, PWA/offline, full i18n dictionary, OTP login, all UP villages/blocks data, order management, payments.

## Technical notes
- Instrument Serif for display headings; system sans for body (no purple; red used sparingly).
- `.liquid-glass` from user spec exactly as provided.
- Uploaded Sarkar2.0 logo will be stored as Lovable Asset and used in header/footer.
- Videos from Asme spec kept in hero as background ambience.
- Reports/roles never on profiles table (per security rules).

Approving this plan starts Phase 1. Reply "next" after to continue phases.