import assert from "node:assert/strict";
import { chooseOffer, createInitialState, generateCampaignSuggestion, summarizeAnalytics } from "../src/rule-engine.js";

const db = createInitialState();

const ganeshaOrder = {
  id: "order_test_1",
  totalPrice: 2499,
  customerType: "first_time",
  paymentType: "prepaid",
  lineItems: [{ productId: "prod_ganesha_dome", quantity: 1, price: 2499 }]
};

const offer = chooseOffer(db, ganeshaOrder);
assert.equal(offer.campaign.id, "camp_ganesha_to_shiva");
assert.equal(offer.offerProduct.id, "prod_shiva_dome");

const highValueOrder = {
  id: "order_test_2",
  totalPrice: 5000,
  customerType: "repeat",
  paymentType: "prepaid",
  lineItems: [{ productId: "prod_lakshmi_dome", quantity: 2, price: 2299 }]
};

const highValueOffer = chooseOffer(db, highValueOrder);
assert.equal(highValueOffer.campaign.id, "camp_high_value_bundle");
assert.equal(highValueOffer.offerProduct.id, "prod_mala_aasan_bundle");

const suggestion = generateCampaignSuggestion(db, { productId: "prod_ganesha_dome" });
assert.equal(suggestion.trigger.productId, "prod_ganesha_dome");
assert.ok(suggestion.offer.productId);
assert.ok(suggestion.design.headline.length > 5);
assert.ok(suggestion.score > 0);

const analytics = summarizeAnalytics(db);
assert.equal(analytics.views, 1);
assert.equal(analytics.clicks, 1);
assert.equal(analytics.purchases, 1);
assert.equal(analytics.revenue, 1999);

console.log("Rule engine tests passed.");
