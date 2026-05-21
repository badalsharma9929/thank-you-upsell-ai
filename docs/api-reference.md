# API Reference

The app exposes a compact JSON API for campaigns, offers, events, analytics, and state.

## `GET /api/state`

Returns the complete prototype state plus summarized analytics.

Used by:

- Dashboard
- Campaign list
- Product catalog
- Analytics page
- Product pages

## `GET /api/analytics`

Returns only analytics output.

Useful for a production dashboard or reporting service.

## `POST /api/campaigns`

Creates a new campaign.

Campaigns support these trigger types:

- Product trigger
- Collection trigger
- Tag trigger
- Order value trigger

Campaigns support these discount types:

- Percentage discount
- Fixed discount
- Free shipping placeholder

## `PUT /api/campaigns/:id`

Updates an existing campaign.

## `POST /api/campaigns/:id/toggle`

Switches a campaign between `active` and `paused`.

## `DELETE /api/campaigns/:id`

Deletes a campaign and removes its related attribution events.

## `POST /api/offer`

Accepts an order-like payload and returns the best offer.

The rule engine checks:

- Campaign priority
- Trigger match
- Purchased product
- Purchased collection
- Purchased product tag
- Order value
- Candidate product availability
- AI-style offer fallback

## `POST /api/events`

Tracks customer or merchant journey events.

Supported event types include:

- `view`
- `click`
- `purchase`
- `bundle_checkout`

## `POST /api/ai/suggest-campaign`

Generates a campaign suggestion using local recommendation scoring.

The output includes:

- Campaign name
- Trigger
- Offer product
- Discount recommendation
- Customer-facing copy
- Reasoning text
- Score

## `POST /api/reset-demo`

Resets the prototype state to the initial catalog, campaigns, and seed analytics.

This is useful for demos and friend reviews.
