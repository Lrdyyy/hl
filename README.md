# HL Stack website

One-page site for HL Stack — web apps, landing pages, secure web pages and automations for AC (HVAC) companies in the US and UK.

Next.js (App Router) + TypeScript. Brand kit lives in `public/brand` (copied unchanged from `hl-stack-brand/brand`); tokens are in `app/brand.css`.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production build
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Live URL, no trailing slash. Makes the Open Graph / Twitter image link absolute. On Vercel it falls back to the production domain if unset. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Email shown in the contact section. |
| `NEXT_PUBLIC_BOOKING_URL` | Booking link (Calendly, Cal.com…) shown as "Book a call". |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | WhatsApp number, international format, digits only. Adds the WhatsApp link in the "Chat with us" card. The Email link there uses `NEXT_PUBLIC_CONTACT_EMAIL`. |

With neither contact variable set, the contact section shows "Contact details coming soon".

## Deploy on Vercel

1. Push this folder to a GitHub repo.
2. In Vercel: **Add New → Project**, import the repo. Framework preset: Next.js (default settings).
3. Under **Environment Variables**, add the three variables above.
4. Deploy. After adding a custom domain, set `NEXT_PUBLIC_SITE_URL` to it and redeploy.
