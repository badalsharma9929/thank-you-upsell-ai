export function createInitialState() {
  return {
    shop: {
      name: "Perfect Plants Decor",
      domain: "perfectplantsdecor.myshopify.com",
      currency: "INR"
    },
    products: [
      {
        id: "prod_ganesha_dome",
        title: "Temple Significance Dome",
        handle: "temple-significance-dome",
        category: "Home Decor",
        subtitle: "A premium decorative dome for pooja corners, consoles, and gifting.",
        description:
          "A handcrafted temple-inspired dome designed for peaceful corners of the home. It works well on side tables, mandir shelves, entry consoles, and premium festive gift boxes.",
        features: ["Hand-finished base", "Warm ambient presence", "Gift-ready decor piece", "Easy to clean"],
        price: 2499,
        compareAtPrice: 2999,
        marginPercent: 58,
        inventory: 42,
        rating: 4.7,
        reviews: 842,
        deliveryDays: 4,
        tags: ["spiritual", "sanatan", "dome", "best-seller"],
        collections: ["sanatan", "home-decor"],
        image: "https://images.unsplash.com/photo-1604608672516-7f2cc4f7c1a9?auto=format&fit=crop&w=900&q=80",
        photos: [
          "https://images.unsplash.com/photo-1604608672516-7f2cc4f7c1a9?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1583089892943-e02e5b017b6a?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1604014237800-1c9102c219da?auto=format&fit=crop&w=1200&q=80"
        ]
      },
      {
        id: "prod_shiva_dome",
        title: "Luxury Temple Dome",
        handle: "luxury-temple-dome",
        category: "Luxury Decor",
        subtitle: "A richer dome piece for premium home styling and festive gifting.",
        description:
          "A luxury decor dome with a more elevated finish, made for customers who want their pooja or living space to feel more complete and considered.",
        features: ["Premium display finish", "Works as a pair", "High perceived gifting value", "Best for shelves and consoles"],
        price: 2499,
        compareAtPrice: 2999,
        marginPercent: 61,
        inventory: 35,
        rating: 4.6,
        reviews: 519,
        deliveryDays: 4,
        tags: ["spiritual", "sanatan", "dome", "addon"],
        collections: ["sanatan", "home-decor"],
        image: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=900&q=80",
        photos: [
          "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=1200&q=80"
        ]
      },
      {
        id: "prod_lakshmi_dome",
        title: "Prosperity Temple Dome",
        handle: "prosperity-temple-dome",
        category: "Festive Decor",
        subtitle: "A festive dome suited for gifting, housewarming, and pooja styling.",
        description:
          "A warm, giftable dome that adds a festive note to shelves, mandir spaces, and entry tables. Often purchased with fragrance or ritual accessories.",
        features: ["Festive finish", "Giftable price point", "Pairs with fragrance sets", "Compact shelf footprint"],
        price: 2299,
        compareAtPrice: 2799,
        marginPercent: 56,
        inventory: 23,
        rating: 4.5,
        reviews: 377,
        deliveryDays: 5,
        tags: ["spiritual", "sanatan", "dome", "gift"],
        collections: ["sanatan", "gifting"],
        image: "https://images.unsplash.com/photo-1625076303371-0c1f7ac8057f?auto=format&fit=crop&w=900&q=80",
        photos: [
          "https://images.unsplash.com/photo-1625076303371-0c1f7ac8057f?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1602872030490-4a484a7b3ba6?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1604014238170-4def1e4e6fcf?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=1200&q=80"
        ]
      },
      {
        id: "prod_car_dome",
        title: "Travel Blessing Mini Dome",
        handle: "travel-blessing-mini-dome",
        category: "Car Decor",
        subtitle: "A compact dome for car dashboards, office desks, and small spaces.",
        description:
          "A small-format decor piece for customers who want the same spiritual style in a car, workspace, or bedside corner.",
        features: ["Compact footprint", "Good impulse add-on", "Works for cars and desks", "Easy low-ticket bundle item"],
        price: 999,
        compareAtPrice: 1299,
        marginPercent: 64,
        inventory: 76,
        rating: 4.4,
        reviews: 691,
        deliveryDays: 3,
        tags: ["spiritual", "car", "addon", "impulse"],
        collections: ["car-accessories", "sanatan"],
        image: "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=900&q=80",
        photos: [
          "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1486006920555-c77dcf18193c?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
        ]
      },
      {
        id: "prod_mala_aasan_bundle",
        title: "Mala and Aasan Ritual Set",
        handle: "mala-aasan-ritual-set",
        category: "Ritual Accessories",
        subtitle: "A practical add-on set for customers building a complete pooja setup.",
        description:
          "A simple accessory set that makes the main decor purchase feel complete. Best used as a bundle add-on or Thank You page offer.",
        features: ["High bundle fit", "Easy add-on", "Completes the ritual setup", "Good margin support"],
        price: 1499,
        compareAtPrice: 1999,
        marginPercent: 52,
        inventory: 18,
        rating: 4.3,
        reviews: 286,
        deliveryDays: 5,
        tags: ["spiritual", "bundle", "addon"],
        collections: ["sanatan", "bundles"],
        image: "https://images.unsplash.com/photo-1607122745720-c60a3a3199b9?auto=format&fit=crop&w=900&q=80",
        photos: [
          "https://images.unsplash.com/photo-1607122745720-c60a3a3199b9?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1545389336-cf090694435e?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1603988363607-e1e4a66962c6?auto=format&fit=crop&w=1200&q=80"
        ]
      },
      {
        id: "prod_fragrance_set",
        title: "Temple Fragrance Set",
        handle: "temple-fragrance-set",
        category: "Fragrance Decor",
        subtitle: "A low-ticket fragrance set that pairs naturally with decor purchases.",
        description:
          "A quick add-on for customers who want the space to feel complete, not just look complete. Strong fit for bundles and recommended products.",
        features: ["Low-ticket impulse item", "Pairs with domes", "Good stock depth", "Easy gifting add-on"],
        price: 799,
        compareAtPrice: 999,
        marginPercent: 68,
        inventory: 90,
        rating: 4.5,
        reviews: 438,
        deliveryDays: 3,
        tags: ["fragrance", "spiritual", "addon", "impulse"],
        collections: ["home-decor", "gifting"],
        image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=80",
        photos: [
          "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1602526432604-029a709e131c?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1602874801006-e26c02c8dd52?auto=format&fit=crop&w=1200&q=80"
        ]
      },
      {
        id: "prod_lotus_lamp",
        title: "Lotus Glow Table Lamp",
        handle: "lotus-glow-table-lamp",
        category: "Lighting Decor",
        subtitle: "A warm accent lamp for side tables, mandir shelves, and entry spaces.",
        description:
          "A soft-glow table lamp designed to make decor setups feel warmer. It pairs well with domes, fragrance products, and festive gift bundles.",
        price: 1899,
        compareAtPrice: 2399,
        marginPercent: 57,
        inventory: 31,
        rating: 4.6,
        reviews: 312,
        deliveryDays: 4,
        tags: ["lamp", "home-decor", "addon", "gift"],
        collections: ["home-decor", "lighting", "gifting"],
        image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80",
        photos: [
          "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80",
          "https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=1200&q=80"
        ],
        features: ["Warm ambient light", "Premium decor styling", "Pairs with domes", "Gift-friendly packaging"]
      }
    ],
    campaigns: [
      {
        id: "camp_ganesha_to_shiva",
        name: "Temple Significance to Luxury Dome",
        status: "active",
        priority: 95,
        trigger: { type: "product", productId: "prod_ganesha_dome" },
        offer: { type: "product", productId: "prod_shiva_dome" },
        discount: { type: "percentage", value: 20, codePrefix: "PRIVATE20" },
        destination: { type: "product", url: "/storefront/product/luxury-temple-dome" },
        design: {
          headline: "Luxury Temple Dome pairs well with your order",
          description: "You ordered Temple Significance Dome. Luxury Temple Dome is a natural match for the same space, now available at a lower post-order price.",
          cta: "View Offer",
          urgency: "Reserved for this order for a short time",
          showTimer: true,
          timerSeconds: 600
        },
        ai: { enabled: false, reason: "Manual best-fit cross-sell" },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: "camp_sanatan_addon",
        name: "Sanatan Collection Smart Add-on",
        status: "active",
        priority: 70,
        trigger: { type: "collection", collection: "sanatan" },
        offer: { type: "ai", fallbackProductId: "prod_fragrance_set" },
        discount: { type: "fixed", value: 300, codePrefix: "SANATAN300" },
        destination: { type: "product", url: "" },
        design: {
          headline: "A useful add-on for your order",
          description: "Based on what you bought, this add-on is a practical match and is in stock today.",
          cta: "See Details",
          urgency: "Discount is linked to this completed order",
          showTimer: false,
          timerSeconds: 600
        },
        ai: { enabled: true, reason: "Ranks candidates by tags, collection match, inventory, and margin" },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      },
      {
        id: "camp_high_value_bundle",
        name: "High Value Ritual Set Offer",
        status: "active",
        priority: 80,
        trigger: { type: "order_value", min: 2000 },
        offer: { type: "product", productId: "prod_mala_aasan_bundle" },
        discount: { type: "percentage", value: 15, codePrefix: "BUNDLE15" },
        destination: { type: "product", url: "/storefront/product/mala-aasan-ritual-set" },
        design: {
          headline: "Your order qualifies for a bundle price",
          description: "Add Mala and Aasan as a complete set without searching again.",
          cta: "View Bundle",
          urgency: "Available because your order value crossed the offer threshold",
          showTimer: true,
          timerSeconds: 900
        },
        ai: { enabled: false, reason: "Order value trigger" },
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }
    ],
    events: [
      {
        id: "evt_seed_view_1",
        type: "view",
        campaignId: "camp_ganesha_to_shiva",
        orderId: "order_seed_1",
        productId: "prod_shiva_dome",
        revenue: 0,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
        metadata: {}
      },
      {
        id: "evt_seed_click_1",
        type: "click",
        campaignId: "camp_ganesha_to_shiva",
        orderId: "order_seed_1",
        productId: "prod_shiva_dome",
        revenue: 0,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 7).toISOString(),
        metadata: {}
      },
      {
        id: "evt_seed_purchase_1",
        type: "purchase",
        campaignId: "camp_ganesha_to_shiva",
        orderId: "order_seed_2",
        productId: "prod_shiva_dome",
        revenue: 1999,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
        metadata: { discountCode: "PRIVATE20-10001" }
      }
    ],
    updatedAt: new Date().toISOString()
  };
}

export function summarizeAnalytics(db) {
  const summary = {
    views: 0,
    clicks: 0,
    purchases: 0,
    revenue: 0,
    bundleCheckouts: 0,
    bundleRevenue: 0,
    bundleDiscount: 0,
    bundleProfit: 0,
    ctr: 0,
    conversionRate: 0,
    revenuePerView: 0,
    campaigns: []
  };

  for (const event of db.events) {
    if (event.type === "view") summary.views += 1;
    if (event.type === "click") summary.clicks += 1;
    if (event.type === "purchase") {
      summary.purchases += 1;
      summary.revenue += Number(event.revenue || 0);
    }
    if (event.type === "bundle_checkout") {
      summary.bundleCheckouts += 1;
      summary.bundleRevenue += Number(event.revenue || 0);
      summary.bundleDiscount += Number(event.metadata?.discount || 0);
      summary.bundleProfit += Number(event.metadata?.profit || 0);
    }
  }

  summary.ctr = percent(summary.clicks, summary.views);
  summary.conversionRate = percent(summary.purchases, summary.clicks);
  summary.revenuePerView = summary.views ? Math.round(summary.revenue / summary.views) : 0;

  summary.campaigns = db.campaigns.map((campaign) => {
    const events = db.events.filter((event) => event.campaignId === campaign.id);
    const views = events.filter((event) => event.type === "view").length;
    const clicks = events.filter((event) => event.type === "click").length;
    const purchases = events.filter((event) => event.type === "purchase").length;
    const revenue = events
      .filter((event) => event.type === "purchase")
      .reduce((total, event) => total + Number(event.revenue || 0), 0);

    return {
      campaignId: campaign.id,
      campaignName: campaign.name,
      views,
      clicks,
      purchases,
      revenue,
      ctr: percent(clicks, views),
      conversionRate: percent(purchases, clicks)
    };
  });

  return summary;
}

export function chooseOffer(db, order) {
  const purchasedIds = new Set((order.lineItems || []).map((item) => item.productId));
  const purchasedProducts = db.products.filter((product) => purchasedIds.has(product.id));
  const activeCampaigns = db.campaigns
    .filter((campaign) => campaign.status === "active")
    .sort((a, b) => b.priority - a.priority);

  for (const campaign of activeCampaigns) {
    const matchedProduct = findTriggerProduct(campaign.trigger, order, purchasedProducts);
    if (!matchedProduct) continue;

    const offerProduct = resolveOfferProduct(db, campaign, purchasedProducts);
    if (!offerProduct) continue;

    return {
      campaign,
      purchasedProduct: matchedProduct,
      offerProduct,
      reason: buildReason(campaign, matchedProduct, offerProduct)
    };
  }

  return null;
}

export function generateCampaignSuggestion(db, input = {}) {
  const purchasedProduct =
    db.products.find((product) => product.id === input.productId) ||
    db.products.find((product) => product.id === "prod_ganesha_dome") ||
    db.products[0];

  const candidates = rankCandidateProducts(db, purchasedProduct, [purchasedProduct]);
  const offerProduct = candidates[0] || db.products.find((product) => product.id !== purchasedProduct.id);
  const discountValue = offerProduct.price > 2000 ? 18 : 12;

  return {
    name: `${purchasedProduct.title} to ${offerProduct.title}`,
    trigger: { type: "product", productId: purchasedProduct.id },
    offer: { type: "product", productId: offerProduct.id },
    discount: { type: "percentage", value: discountValue, codePrefix: `AI${discountValue}` },
    destination: { type: "product", url: `/storefront/product/${offerProduct.handle}` },
    design: {
      headline: `${offerProduct.title} is a sensible next add-on`,
      description: `${offerProduct.title} matches ${purchasedProduct.title} by category signals, stock health, and price fit.`,
      cta: `View ${discountValue}% Offer`,
      urgency: "Recommended from this order context, not shown storewide",
      showTimer: true,
      timerSeconds: 600
    },
    ai: {
      enabled: true,
      reason: buildReason({ ai: { enabled: true } }, purchasedProduct, offerProduct)
    },
    score: scoreCandidate(purchasedProduct, offerProduct)
  };
}

function findTriggerProduct(trigger, order, purchasedProducts) {
  if (trigger.type === "product") {
    return purchasedProducts.find((product) => product.id === trigger.productId);
  }

  if (trigger.type === "collection") {
    return purchasedProducts.find((product) => product.collections.includes(trigger.collection));
  }

  if (trigger.type === "tag") {
    return purchasedProducts.find((product) => product.tags.includes(trigger.tag));
  }

  if (trigger.type === "order_value") {
    const min = Number(trigger.min || 0);
    const max = Number(trigger.max || Number.POSITIVE_INFINITY);
    const total = Number(order.totalPrice || 0);
    return total >= min && total <= max ? purchasedProducts[0] : null;
  }

  if (trigger.type === "customer") {
    return order.customerType === trigger.customerType ? purchasedProducts[0] : null;
  }

  return null;
}

function resolveOfferProduct(db, campaign, purchasedProducts) {
  const purchasedIds = new Set(purchasedProducts.map((product) => product.id));

  if (campaign.offer.type === "product") {
    const product = db.products.find((item) => item.id === campaign.offer.productId);
    return product && product.inventory > 0 && !purchasedIds.has(product.id) ? product : null;
  }

  if (campaign.offer.type === "collection") {
    return db.products.find(
      (product) =>
        !purchasedIds.has(product.id) &&
        product.inventory > 0 &&
        product.collections.includes(campaign.offer.collection)
    );
  }

  if (campaign.offer.type === "ai") {
    const candidates = rankCandidateProducts(db, purchasedProducts[0], purchasedProducts);
    return candidates[0] || db.products.find((product) => product.id === campaign.offer.fallbackProductId);
  }

  return null;
}

function rankCandidateProducts(db, purchasedProduct, purchasedProducts) {
  const purchasedIds = new Set(purchasedProducts.map((product) => product.id));
  return db.products
    .filter((product) => !purchasedIds.has(product.id) && product.inventory > 0)
    .map((product) => ({
      product,
      score: scoreCandidate(purchasedProduct, product)
    }))
    .sort((a, b) => b.score - a.score)
    .map((item) => item.product);
}

function scoreCandidate(purchasedProduct, candidate) {
  const sharedTags = candidate.tags.filter((tag) => purchasedProduct.tags.includes(tag)).length;
  const sharedCollections = candidate.collections.filter((collection) =>
    purchasedProduct.collections.includes(collection)
  ).length;
  const marginScore = Math.min(candidate.marginPercent, 70) / 10;
  const inventoryScore = Math.min(candidate.inventory, 50) / 10;
  const ratingScore = Number(candidate.rating || 4) * 2;
  const reviewScore = Math.min(Number(candidate.reviews || 0), 1000) / 200;
  const impulseBoost = candidate.price < purchasedProduct.price ? 5 : 0;
  const addonBoost = candidate.tags.includes("addon") ? 8 : 0;
  const deliveryBoost = candidate.deliveryDays <= 3 ? 3 : 0;
  return sharedTags * 8 + sharedCollections * 12 + marginScore + inventoryScore + ratingScore + reviewScore + impulseBoost + addonBoost + deliveryBoost;
}

function buildReason(campaign, purchasedProduct, offerProduct) {
  const sharedTags = offerProduct.tags.filter((tag) => purchasedProduct.tags.includes(tag));
  const sharedCollections = offerProduct.collections.filter((collection) =>
    purchasedProduct.collections.includes(collection)
  );

  if (campaign.ai?.enabled) {
    return `${offerProduct.title} was selected because it matches the order category, has ${offerProduct.inventory} units available, a ${offerProduct.rating}/5 rating, and a healthy ${offerProduct.marginPercent}% margin.`;
  }

  return `${offerProduct.title} is mapped as the next best offer after ${purchasedProduct.title}.`;
}

function sharedCollectionLabel(purchasedProduct, offerProduct) {
  const shared = purchasedProduct.collections.find((collection) => offerProduct.collections.includes(collection));
  return shared ? shared.replace(/-/g, " ") : "post-purchase";
}

function percent(part, total) {
  return total ? Number(((part / total) * 100).toFixed(1)) : 0;
}
