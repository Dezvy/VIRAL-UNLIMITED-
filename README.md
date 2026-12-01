# VIRAL UNLIMITED — Frontend Preview

A responsive, mobile-first storefront concept for the VIRAL UNLIMITED digital-services marketplace.

## Included
- Responsive homepage and navigation
- Product catalogue with category filters and search
- Product-detail modal
- Login and registration interface mockups
- Wallet overview mockup
- How-it-works and support sections
- Purple brand identity

## Run locally
Open `index.html` in a modern browser. For a local development server, run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Important: preview only
This package is the frontend starting point. It does **not** include real registration, login, wallet balances, payment processing, order fulfilment, inventory APIs, or secure credential delivery. Those features require a backend, database, server-side validation, verified payment webhooks, access controls and security testing. Do not accept customer payments or store real credentials using this frontend alone.

All catalogue items, availability and prices are illustrative placeholders. Replace them with accurate, authorized products and verified supplier terms before launch. The catalogue is designed around legitimate subscriptions, hosting, setup and other permitted digital services—not unauthorized resale or transfer of consumer accounts.

## Suggested deployment
The static frontend can be deployed to GitHub Pages, Netlify or Cloudflare Pages. The backend and database must be deployed separately. Configure a production domain only after the backend, HTTPS, payment verification, privacy notice and support process are ready.

## Project structure
- `index.html` — homepage
- `css/style.css` — responsive design system
- `js/app.js` — catalogue filtering and frontend interactions
- `privacy.html` — starter privacy notice
