# HL Stack website

One-page site for HL Stack — web development, automation, AI, cloud and cybersecurity.

Next.js (App Router) + TypeScript. `public/brand` holds only the logo and icon files the site uses (the full kit stays in `hl-stack-brand/brand`); tokens are in `app/brand.css`.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production build
```

## Environment variables

Create `.env.local` with:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Live URL, no trailing slash. Makes the Open Graph / Twitter image link absolute. On Vercel it falls back to the production domain if unset. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Email shown in the contact section. |
| `NEXT_PUBLIC_BOOKING_URL` | Booking link (Calendly, Cal.com…) shown as "Book a call". |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number, international format, digits only. Adds a WhatsApp button in the contact section. |

With no contact variable set, the contact section shows "Contact details coming soon".

## Deploy on Vercel

1. Push this folder to a GitHub repo.
2. In Vercel: **Add New → Project**, import the repo. Framework preset: Next.js (default settings).
3. Under **Environment Variables**, add the variables above.
4. Deploy. After adding a custom domain, set `NEXT_PUBLIC_SITE_URL` to it and redeploy.
