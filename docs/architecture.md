# Architecture

THANKYOUBOOST is intentionally small and easy to inspect. It uses a native Node.js server, a vanilla frontend, and a focused rule engine so the full ecommerce flow is understandable without a heavy framework.

## Runtime Flow

```text
User opens app
  |
  |-- Static assets are served from public/
  |
  |-- Frontend requests /api/state
  |
  |-- server.js loads prototype data
  |
  |-- src/rule-engine.js summarizes analytics and ranks offers
  |
  |-- Frontend renders dashboard, product pages, bundles, campaigns, and analytics
```

## Main Files

| File | Role |
| --- | --- |
| `server.js` | HTTP server, API routes, static routing, Vercel handler export. |
| `api/index.js` | Vercel serverless entrypoint. |
| `src/rule-engine.js` | Products, campaigns, analytics summaries, offer selection, and recommendation scoring. |
| `public/index.html` | Merchant dashboard shell and app sections. |
| `public/app.js` | Frontend state, rendering, product-page flow, campaign actions, cart behavior, and API calls. |
| `public/styles.css` | Full visual system for dashboard, product pages, bundles, cart, and analytics. |
| `test/rule-engine.test.js` | Business-logic tests for rules and analytics. |
| `vercel.json` | Routes all public and API requests through the Vercel function. |

## Data Model

The prototype data contains:

- `shop`: merchant display information
- `products`: ecommerce catalog with price, inventory, rating, margin, tags, collections, images, and descriptions
- `campaigns`: trigger, offer, discount, destination, priority, copy, and status
- `events`: view, click, purchase, and bundle checkout events

## Recommendation Logic

Product recommendations are ranked by:

- Shared product tags
- Shared collections
- Add-on or impulse-buy intent
- Price fit
- Rating and review quality
- Inventory health
- Margin quality
- Delivery speed

The goal is to recommend products that feel natural to customers and useful to merchants.

## Deployment Shape

Locally, `node server.js` starts a normal Node server.

On Vercel, the same `handler` is exported and used as a serverless function. This keeps local and deployed behavior close while still working on an always-available review URL.
