# Stripe Checkout Demo

A small full-stack demo store: 3 digital products, Stripe Checkout, and a
webhook that fulfils orders. **Test mode only — no real money moves here.**

Live demo: https://stripe-checkout-demo.vercel.app (deploy pending — the
Vercel connection needs re-authorisation for the team scope; see
"Deploying" below)
Author: Muhammad Khizar — Dynamics 365 / Power Platform and full-stack
developer (React, Next.js, Node.js). Upwork:
https://www.upwork.com/freelancers/~01c5c6bc0e7d162f7b

## What it does

- Storefront with 3 digital products:
  - Power Automate Flow Template Pack — $29
  - Dynamics 365 Plugin Starter Kit — $49
  - AI Resume Review, 1 credit — $19
- Each Buy button calls `POST /api/checkout`, which creates a Stripe
  Checkout Session (test mode) and redirects to Stripe's hosted page.
- After payment, Stripe sends a `checkout.session.completed` webhook to
  `POST /api/webhook`. The endpoint verifies the signature with
  `STRIPE_WEBHOOK_SECRET` and records the fulfilled order.
- `/orders` lists fulfilled orders. The store is demo-only and in-memory:
  orders can disappear when the serverless function cold-starts. A real
  store would write to a database (e.g. Vercel Postgres, Supabase).
- `/success` and `/cancel` pages handle the return from Stripe.

## Architecture

- Next.js 16 (App Router) + React 19, deployed on Vercel.
- `app/api/checkout/route.ts` — creates the Checkout Session with inline
  `price_data` (no pre-made Stripe products needed).
- `app/api/webhook/route.ts` — verifies the Stripe signature, handles
  `checkout.session.completed`, records the order.
- `app/api/orders/route.ts` — reads the demo order store.
- `lib/products.ts` — the 3 products. `lib/stripe.ts` — Stripe client
  (null when no key is set, so the UI degrades gracefully).
- `lib/orders.ts` — demo-only in-memory order store (+ best-effort local
  JSON file in local dev).

## Run locally

```bash
npm install
cp .env.local.example .env.local   # then fill in your TEST keys
npm run dev
```

Open http://localhost:3000.

## Environment variables (test mode only)

| Variable | Where it comes from |
| --- | --- |
| `STRIPE_SECRET_KEY` | Stripe Dashboard → Developers → API keys → Secret key, test mode (`sk_test_…`) |
| `STRIPE_PUBLISHABLE_KEY` | Same page → Publishable key (`pk_test_…`) |
| `STRIPE_WEBHOOK_SECRET` | Stripe Dashboard → Developers → Webhooks → Add endpoint → `https://<your-domain>/api/webhook` → Signing secret (`whsec_…`) |

Never use live keys (`sk_live_…`) in this demo, and never commit any key.
Keys live in env vars only (`.env.local` locally, Vercel project settings
when deployed).

To get test keys: create a free account at https://dashboard.stripe.com,
switch to **Test mode** (toggle, top right), then Developers → API keys.
No card or business details are needed for test mode.

## Deploying

Vercel, project name `stripe-checkout-demo`, linked to this repo so pushes
auto-deploy. Set the three test-mode env vars in the Vercel project
settings (Production + Preview): `STRIPE_SECRET_KEY`,
`STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET`, then redeploy.
Once live, add the webhook endpoint in the Stripe Dashboard pointing at
`https://stripe-checkout-demo.vercel.app/api/webhook`.

## Test it

- Pay with test card **4242 4242 4242 4242**, any future expiry, any CVC,
  any postcode.
- Try a failing card too: **4000 0000 0000 0002** (card declined).
- Cancel from the Stripe page to see the cancel page.

## Webhook testing with the Stripe CLI

```bash
stripe login
stripe listen --forward-to localhost:3000/api/webhook
# in another terminal, with the listener running:
stripe trigger checkout.session.completed
```

The listener prints a webhook signing secret (`whsec_…`) — put it in
`.env.local` as `STRIPE_WEBHOOK_SECRET` and restart `npm run dev`.

On the deployed site, add the webhook endpoint in the Stripe Dashboard
(Developers → Webhooks → Add endpoint, URL
`https://stripe-checkout-demo.vercel.app/api/webhook`, event
`checkout.session.completed`) and use the signing secret it shows.

## What is NOT here (on purpose)

- No live keys, no real payments, no stored customer data beyond the
  demo order list.
- No database: the order store is in-memory by design for this demo.
- No user accounts or login: Checkout collects the buyer's email itself.
