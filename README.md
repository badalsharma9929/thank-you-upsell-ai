# THANKYOUBOOST

An AI-assisted Shopify upsell and bundle automation prototype for product pages, Thank You page offers, and merchant-side revenue analysis.

[Live demo](https://files-mentioned-by-the-user-shopify-topaz.vercel.app) | [Product page example](https://files-mentioned-by-the-user-shopify-topaz.vercel.app/products/luxury-temple-dome)

## Project Summary

THANKYOUBOOST is a working ecommerce growth tool built around one idea: help merchants increase average order value by showing the right bundle, add-on, or post-purchase offer at the right moment.

The app includes a merchant dashboard, campaign builder, home decor catalog, ecommerce-style product pages, live bundle cart logic, recommendation scoring, and analytics attribution. It is designed as a strong MVP foundation for a future Shopify app using Checkout UI Extensions and Shopify Admin APIs.

## Core Features

- Merchant dashboard with revenue, bundle checkout, profit, and conversion metrics
- Campaign builder for product, collection, tag, and order-value triggers
- Product catalog with realistic home decor products and ecommerce-style tiles
- Product detail pages with galleries, price, ratings, stock, category, features, and description
- Live bundle builder where selected add-ons update subtotal, discount, and final payable amount instantly
- Recommended product section based on shared tags, collections, price fit, and add-on intent
- Cart-style checkout panel where analytics only updates after `Buy Now`
- Post-purchase Thank You offer flow with discount links and attribution events
- AI-style campaign suggestion generator powered by local scoring rules
- Vercel deployment with serverless routing
- Local JSON data persistence for prototype usage

## Product Experience

The customer-facing side behaves like a small ecommerce storefront:

1. Customer opens a product from the catalog.
2. Product page shows real ecommerce content: image gallery, price, category, rating, delivery, stock, and product features.
3. Customer selects bundle add-ons or recommended products.
4. Cart updates instantly with subtotal, bundle discount, and final payable amount.
5. Analytics updates only when the customer completes the purchase action.

## Merchant Pages

| Page | Purpose |
| --- | --- |
| Analysis | Gives the merchant an overview of bundle revenue, checkouts, estimated profit, conversion, and campaign health. |
| Campaigns | Lets the merchant create, pause, activate, delete, and preview post-purchase offers. |
| Products | Shows the home decor catalog and lets users open detailed product pages with bundles and recommendations. |
| Analytics | Displays revenue intelligence, attribution events, campaign performance, and conversion data. |
| Storefront product route | Public product page at `/products/:handle` with bundle cart and recommended add-ons. |
| Post-purchase offer route | Discount destination page at `/storefront/product/:handle` for Thank You page campaigns. |

## Products Included

- Temple Significance Dome
- Luxury Temple Dome
- Prosperity Temple Dome
- Travel Blessing Mini Dome
- Mala and Aasan Ritual Set
- Temple Fragrance Set
- Lotus Glow Table Lamp

The catalog is focused on home decor, spiritual decor, gifting, fragrance, lighting, and ritual accessories so bundles feel natural instead of random.

## Tech Stack

| Area | Technology |
| --- | --- |
| Runtime | Node.js 20+ |
| Server | Native Node HTTP server |
| Frontend | HTML, CSS, vanilla JavaScript |
| State and business logic | Local JSON database plus rule-engine module |
| Recommendation logic | Tag, collection, price, inventory, rating, margin, and add-on scoring |
| Deployment | Vercel serverless functions |
| Testing | Node-based rule-engine tests |
| Version control | Git and GitHub |

## Services And Integrations

- Vercel: public deployment and review hosting
- GitHub: source control and portfolio repository
- Shopify-ready architecture: designed for future OAuth, Admin GraphQL, Checkout UI Extension, discounts, and webhooks
- Unsplash-hosted product imagery for realistic prototype visuals

## Architecture

```text
Browser
  |
  |-- public/index.html
  |-- public/app.js
  |-- public/styles.css
  |
Node/Vercel handler
  |
  |-- server.js
  |-- api/index.js
  |
Business logic
  |
  |-- src/rule-engine.js
  |
Prototype data
  |
  |-- data/db.json local only
```

## API Surface

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/state` | Returns shop data, products, campaigns, events, and summarized analytics. |
| GET | `/api/analytics` | Returns summarized analytics only. |
| POST | `/api/campaigns` | Creates a campaign. |
| PUT | `/api/campaigns/:id` | Updates a campaign. |
| POST | `/api/campaigns/:id/toggle` | Activates or pauses a campaign. |
| DELETE | `/api/campaigns/:id` | Deletes a campaign and related events. |
| POST | `/api/offer` | Chooses the best post-purchase offer for an order. |
| POST | `/api/events` | Tracks view, click, purchase, and bundle checkout events. |
| POST | `/api/ai/suggest-campaign` | Generates an AI-style campaign recommendation. |
| POST | `/api/reset-demo` | Resets prototype data. |

## Local Setup

```powershell
npm.cmd start
```

Then open:

```text
http://localhost:4173
```

You can also run directly:

```powershell
node server.js
```

## Tests

```powershell
npm.cmd test
```

or:

```powershell
node test/rule-engine.test.js
```

## Deployment

This project is deployed on Vercel.

```powershell
npx.cmd vercel deploy --prod --yes
```

The deployment uses:

- `server.js` as the shared app handler
- `api/index.js` as the Vercel entrypoint
- `vercel.json` rewrites so product routes and API routes work from the same deployment

## Production Roadmap

To make this a real Shopify production app, the next steps are:

- Build the app with the Shopify Remix app template
- Add Shopify OAuth and secure shop session handling
- Replace local JSON data with PostgreSQL, Prisma, or another hosted database
- Connect Shopify Admin GraphQL for products, collections, orders, customers, and discount codes
- Build a Checkout UI Extension for `purchase.thank-you.block.render`
- Track real attribution through webhooks and checkout/order events
- Add merchant authentication and role-based access
- Add campaign drafts, scheduling, priority rules, and A/B testing
- Add AI-generated copy and product matching through a production AI API
- Add observability with logs, error tracking, uptime monitoring, and analytics dashboards
- Add automated CI checks and preview deployments for every pull request

## Official References

- [Shopify Checkout UI Extension targets](https://shopify.dev/docs/api/checkout-ui-extensions/latest/targets)
- [Shopify Thank You page block target](https://shopify.dev/docs/api/checkout-ui-extensions/latest/targets/block/purchase-thank-you-block-render)
- [Vercel Node.js runtime](https://vercel.com/docs/functions/runtimes/node-js)

## Important Prototype Note

The deployed version is ideal for review and portfolio presentation. For real merchant usage, analytics and campaign data should move to a hosted database because serverless file storage is not durable production storage.
