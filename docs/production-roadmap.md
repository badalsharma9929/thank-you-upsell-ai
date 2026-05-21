# Production Roadmap

This prototype is ready for portfolio review and product validation. The next phase is turning it into a real Shopify app with persistent data, merchant authentication, and live store integrations.

## Phase 1: Shopify App Foundation

- Start from the Shopify Remix app template.
- Add OAuth installation and secure session storage.
- Store shop records, access tokens, scopes, and billing status.
- Add app-uninstalled webhook cleanup.
- Move merchant dashboard routes into the authenticated Shopify app shell.

## Phase 2: Real Catalog And Order Data

- Connect Shopify Admin GraphQL.
- Sync products, variants, images, collections, tags, inventory, and price data.
- Sync orders and customer purchase context.
- Replace mock products with shop-owned products.
- Add product search, filters, and collection mapping.

## Phase 3: Durable Storage

- Replace `data/db.json` with PostgreSQL or another hosted database.
- Add Prisma or Drizzle schema.
- Persist campaigns, rules, events, analytics, shop settings, and attribution.
- Add migrations and backup strategy.

## Phase 4: Thank You Page Extension

- Build a Checkout UI Extension targeting `purchase.thank-you.block.render`.
- Use the order context from Shopify to call the offer API.
- Render the best offer inside the Thank You page.
- Track offer impression, click, and purchase events.
- Send customers to a valid product, cart, landing, or checkout destination with the discount applied.

Official Shopify target reference:

- https://shopify.dev/docs/api/checkout-ui-extensions/latest/targets
- https://shopify.dev/docs/api/checkout-ui-extensions/latest/targets/block/purchase-thank-you-block-render

## Phase 5: Discounts And Attribution

- Create discount codes through Shopify Admin GraphQL.
- Attach codes to post-purchase journeys.
- Track attribution by campaign, order, product, customer type, and discount code.
- Add webhook validation for orders and refunds.
- Separate gross revenue, net revenue, discount cost, and estimated margin.

## Phase 6: AI Automation

- Use production AI for campaign copy, offer reasoning, and product matching.
- Add merchant controls for tone, discount limits, exclusions, margin thresholds, and inventory rules.
- Generate campaign drafts instead of publishing automatically.
- Add automatic experiment suggestions based on performance.

## Phase 7: Production Operations

- Add CI checks for tests and linting.
- Add preview deployments for pull requests.
- Add logging, uptime monitoring, and error tracking.
- Add rate limiting and request validation.
- Add role-based merchant access.
- Add billing plans through Shopify Billing API.

## Key Production Risks

- Serverless local file storage is not durable. Use a hosted database.
- Shopify requests need OAuth, HMAC, session, and webhook validation.
- Discount generation must respect store settings and merchant limits.
- AI suggestions should remain drafts until the merchant approves them.
- Analytics must handle refunds, duplicate events, and attribution windows.
