# E‑Commerce (Stripe + NextAuth + Server Cart + Postgres)

Full-stack mini shop using **Next.js 14**, **Prisma + PostgreSQL**, **NextAuth**, and **Stripe Checkout**.

## Features
- Product catalog (CRUD via admin)
- **Auth**: Credentials + optional GitHub OAuth (Prisma adapter & DB sessions)
- **Server-side cart**: stored in DB, merges with user after login
- **Stripe Payments**: hosted Checkout, webhook flips order to `PAID`
- Orders list + detail pages
- Clean Tailwind UI

## Quick Start
```bash
# 0) Prereqs: Node 18+, Postgres, Stripe CLI (for webhooks)
# 1) Install deps
npm i

# 2) Configure env
cp .env.example .env.local
# Update DATABASE_URL, AUTH_SECRET, AUTH_URL, STRIPE keys

# 3) DB & Prisma
npx prisma generate
npx prisma migrate dev --name init
npm run prisma:seed

# 4) Run dev
npm run dev
# In a second terminal, forward Stripe webhooks:
npm run webhook:stripe
```

### Test Login
- Email: `admin@example.com` / Password: `admin123` (from `.env.local` seed)

### Test Payment
- Add items to cart → `/checkout` → Stripe hosted page
- Use Stripe test card: `4242 4242 4242 4242`, any future expiry, any CVC
- On success, webhook marks order `PAID`

## Endpoints
- `GET/POST /api/products` — admin upsert
- `POST /api/stripe/webhook` — Stripe events (listen with Stripe CLI)
- `GET/POST /api/auth/[...nextauth]` — NextAuth

## Notes
- Admin is gated by seed email in `admin/page.tsx` (customize logic).
- For production, set real `AUTH_SECRET`, HTTPS URLs, and deploy a Stripe webhook endpoint.
- To switch to price IDs instead of dynamic prices, create Stripe **Products & Prices** and adjust the checkout creation.
