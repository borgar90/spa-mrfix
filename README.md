# 2 Clean Universal – Next.js single page

A minimal Next.js 14 + TailwindCSS page that matches the provided mock. Includes smooth scroll, quantity controls, Stripe Checkout, Framer Motion, analytics and tests.

## Run locally

1. Install dependencies

```powershell
npm install
```

2. Start dev server

```powershell
npm run dev
```

Open http://localhost:3000

## Build

```powershell
npm run build; npm start
```

## Notes
- CTA “Kjøp nå” anchors to the checkout section.
- Quantity controls: multiple soaps and sponges; price updates in real time.
- Colors and typography are set via Tailwind and CSS variables.

## Stripe Checkout

Set environment variables (copy `.env.example` -> `.env.local`):

- `NEXT_PUBLIC_URL` – Your site URL locally or deployed
- `STRIPE_SECRET_KEY` – Secret API key
- `STRIPE_PRICE_SOAP` – Price ID for the soap product
- `STRIPE_PRICE_SPONGE` – Price ID for the sponge add-on
 - `STRIPE_ENABLE_VIPPS` – Set to `true` if your Stripe account has Vipps enabled

Then run the app and use the checkout button. The API endpoint creates a Stripe Checkout session and redirects.

### Wallets: Vipps, Apple Pay, Google Pay

- Apple Pay and Google Pay are automatically available in Checkout when your Stripe account/domain is verified and wallets are enabled for your account.
- Vipps requires activation in your Stripe dashboard; set `STRIPE_ENABLE_VIPPS=true` to request it from Checkout.

## Analytics

Optionally set `NEXT_PUBLIC_GA_ID` to enable Google Analytics. Vercel Analytics is included by default.

## Tests & formatting

Run tests:

```powershell
npm test
```

Format with Prettier:

```powershell
npm run format
```