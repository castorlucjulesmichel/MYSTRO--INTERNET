# MYSTRO INTERNET

Global connectivity storefront for mobile data bundles and eSIM plans.

## Product scope
- Worldwide destination and operator discovery
- Data bundle purchase for an existing SIM where supported
- eSIM plans for compatible devices
- Physical SIM fulfillment as a future option
- Customer accounts, order history and support
- Admin portal for plans, pricing, orders and provider reconciliation

## Important
This repository starts with the customer-facing UI foundation only. Real data delivery requires contracted connectivity providers, approved API credentials, payment-provider onboarding, country/operator coverage checks, and tested activation webhooks. Never mark an order as active based only on a client-side payment result.

## Stack
- Next.js App Router
- React + TypeScript
- Responsive web customer experience

## Development
```bash
npm install
npm run dev
```

Provider credentials must be stored server-side in environment variables. Do not commit secrets.
