# Shopify Integration Notes

This local MVP is fully runnable without Shopify credentials. To deploy it as a real Shopify app, wire the same campaign, rule-engine, offer, and analytics APIs into a Shopify Remix app plus Checkout UI Extension.

Current Shopify docs list Thank You page targets under Checkout UI Extensions. The flexible block target is:

```toml
[[extensions.targeting]]
target = "purchase.thank-you.block.render"
module = "./ThankYouOffer.jsx"
```

The extension should:

1. Read the order context made available by Shopify's extension APIs.
2. Call the app backend offer endpoint with shop and order context.
3. Render the returned offer block.
4. Track impression and click events.
5. Redirect to product, landing, cart, or allowed checkout destination with a discount code.

Recommended production app pieces:

- Shopify Remix app template
- Shopify Admin GraphQL API
- Checkout UI Extension
- Webhooks for order/create and app/uninstalled
- PostgreSQL database
- Prisma schema based on campaigns, events, recommendations, and attribution
- Real Shopify discount code creation
- HMAC/session validation for all shop-owned requests

Official references:

- https://shopify.dev/docs/api/checkout-ui-extensions/latest/targets
- https://shopify.dev/docs/api/checkout-ui-extensions/latest/targets/block/purchase-thank-you-block-render

Important limitation:

Do not use ScriptTags, checkout.liquid, or legacy additional scripts for this product. The app should be built with Shopify's current extension model.
