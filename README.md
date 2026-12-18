# Mentor Partners

Fullstack Next.js application for Mentor Partners — practical technology and digital skills training (Warrington, UK). Includes the public marketing site, programme/masterclass catalogue, enquiry and enrolment flows, Stripe checkout, a native LMS, and an admin CMS.

## Stack

- Next.js 16 (App Router) + React 19 + Tailwind CSS 4
- PostgreSQL via Prisma 7 (`pg` driver adapter)
- Stripe Checkout + webhooks for payments
- Vitest for unit tests

## Getting started

```bash
npm install
cp .env.example .env   # then fill in values
npm run db:migrate     # apply Prisma migrations
npm run db:seed        # seed demo content and test accounts
npm run dev
```

Open http://localhost:3000.

### Environment variables

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Postgres connection string |
| `APP_URL` / `NEXT_PUBLIC_APP_URL` | Canonical app URL (used for Stripe redirects, sitemap, emails) |
| `STRIPE_SECRET_KEY` | Stripe secret key (`sk_test_...` / `sk_live_...`) |
| `STRIPE_WEBHOOK_SECRET` | Signing secret for `/api/stripe/webhook` |

Without Stripe keys, checkout returns a "payments not configured" message and admin manual payments remain available.

### Stripe webhook

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Use the printed `whsec_...` as `STRIPE_WEBHOOK_SECRET`. In production, add an endpoint in the Stripe dashboard for `checkout.session.completed` and `checkout.session.async_payment_failed` (or `payment_intent.payment_failed`).

### Test accounts (after seeding)

- Learner: `learner@mentorpartners.test` / `Learner123!`
- Admin: `admin@mentorpartners.test` / `Admin123!`

## Scripts

```bash
npm run dev        # dev server
npm run build      # production build
npm run start      # serve production build
npm run lint       # eslint
npm run typecheck  # tsc --noEmit
npm test           # vitest
npm run db:migrate # prisma migrate dev
npm run db:seed    # seed database
npm run db:studio  # prisma studio
```

## Deploying to Vercel

1. Push the repo and import it in Vercel (framework preset: Next.js is auto-detected).
2. Add the environment variables above in Project Settings → Environment Variables.
3. Point `DATABASE_URL` at a managed Postgres (Neon, Supabase, Vercel Postgres, RDS).
4. Run `npx prisma migrate deploy` against the production database (e.g. `vercel env pull` locally, or a CI step), then `npm run db:seed` if you want demo content.
5. Configure the Stripe webhook endpoint and set `STRIPE_WEBHOOK_SECRET`.

## Project layout

- `src/app` — routes (public pages, `/lms`, `/admin`, `/checkout`, `/api`)
- `src/components` — UI components and client forms
- `src/lib` — auth, prisma client, stripe helpers, LMS/payment fulfilment, rate limiting
- `prisma` — schema, migrations, seed
