const state = {
  products: [],
  campaigns: [],
  analytics: {},
  events: [],
  eventFilter: "all",
  bundleSelected: new Set()
};
let countdownInterval = null;

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0
});

const selectors = {
  shopName: document.querySelector("#shopName"),
  shopDomain: document.querySelector("#shopDomain"),
  metricViews: document.querySelector("#metricViews"),
  metricClicks: document.querySelector("#metricClicks"),
  metricPurchases: document.querySelector("#metricPurchases"),
  metricRevenue: document.querySelector("#metricRevenue"),
  metricRevenuePerView: document.querySelector("#metricRevenuePerView"),
  metricCtr: document.querySelector("#metricCtr"),
  metricActive: document.querySelector("#metricActive"),
  conversionRate: document.querySelector("#conversionRate"),
  campaignPerformance: document.querySelector("#campaignPerformance"),
  campaignList: document.querySelector("#campaignList"),
  campaignCount: document.querySelector("#campaignCount"),
  decisionBoard: document.querySelector("#decisionBoard"),
  productList: document.querySelector("#productList"),
  productChoiceGrid: document.querySelector("#productChoiceGrid"),
  productPagePanel: document.querySelector("#productPagePanel"),
  backToCatalogButton: document.querySelector("#backToCatalogButton"),
  galleryThumbs: document.querySelector("#galleryThumbs"),
  simProductCategory: document.querySelector("#simProductCategory"),
  simProductImage: document.querySelector("#simProductImage"),
  simProductTitle: document.querySelector("#simProductTitle"),
  simProductDescription: document.querySelector("#simProductDescription"),
  simProductPrice: document.querySelector("#simProductPrice"),
  simProductCompare: document.querySelector("#simProductCompare"),
  simProductMeta: document.querySelector("#simProductMeta"),
  productFeatures: document.querySelector("#productFeatures"),
  bundleItems: document.querySelector("#bundleItems"),
  bundleSummary: document.querySelector("#bundleSummary"),
  recommendedProducts: document.querySelector("#recommendedProducts"),
  checkoutResult: document.querySelector("#checkoutResult"),
  aiSuggestion: document.querySelector("#aiSuggestion"),
  analyticsRevenue: document.querySelector("#analyticsRevenue"),
  analyticsAov: document.querySelector("#analyticsAov"),
  analyticsRpv: document.querySelector("#analyticsRpv"),
  analyticsBars: document.querySelector("#analyticsBars"),
  eventList: document.querySelector("#eventList"),
  eventFilters: document.querySelector("#eventFilters"),
  toast: document.querySelector("#toast")
};

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    const section = link.dataset.section;
    document.querySelectorAll(".nav-link").forEach((item) => item.classList.toggle("active", item === link));
    document.querySelectorAll(".section").forEach((item) => item.classList.toggle("active", item.id === section));
  });
});

document.querySelector("#triggerTypeSelect").addEventListener("change", syncCampaignForm);
document.querySelector("#discountTypeSelect").addEventListener("change", syncCampaignForm);
document.querySelector("#previewProductSelect").addEventListener("change", () => {
  syncProductChoiceCards(document.querySelector("#previewProductSelect").value);
  state.bundleSelected.clear();
  renderStoreSimulator();
});
selectors.backToCatalogButton.addEventListener("click", () => {
  selectors.productPagePanel.classList.remove("active");
  selectors.productChoiceGrid.scrollIntoView({ behavior: "smooth", block: "start" });
});
document.querySelector("#buyBundleButton").addEventListener("click", () => {
  document.querySelector("#previewForm").requestSubmit();
});
selectors.eventFilters.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;
  state.eventFilter = button.dataset.filter;
  selectors.eventFilters.querySelectorAll("button").forEach((item) => {
    item.classList.toggle("active", item === button);
  });
  renderAnalytics();
});

document.querySelector("#campaignForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const triggerProduct = findProduct(form.get("triggerProduct"));
  const offerProduct = findProduct(form.get("offerProduct"));
  const discountValue = Number(form.get("discountValue"));
  const triggerType = form.get("triggerType");
  const discountType = form.get("discountType");
  const destinationType = form.get("destinationType");
  const trigger = buildTriggerFromForm(form, triggerType, triggerProduct);

  await api("/api/campaigns", {
    method: "POST",
    body: {
      name: form.get("name"),
      trigger,
      offer: { type: "product", productId: offerProduct.id },
      discount: {
        type: discountType,
        value: discountType === "free_shipping" ? 0 : discountValue,
        codePrefix: discountType === "percentage" ? `PRIVATE${discountValue}` : discountType === "fixed" ? `SAVE${discountValue}` : "SHIPFREE"
      },
      destination: { type: destinationType, url: `/storefront/product/${offerProduct.handle}` },
      design: {
        headline: form.get("headline"),
        description: form.get("description"),
        cta: form.get("cta"),
        urgency: form.get("urgency"),
        showTimer: form.get("showTimer") === "true",
        timerSeconds: 600
      },
      ai: { enabled: false, reason: "Manual merchant campaign" }
    }
  });

  showToast("Campaign created and activated.");
  await loadState();
});

document.querySelector("#previewForm").addEventListener("submit", async (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const product = findProduct(form.get("productId"));
  const bundleProducts = getSelectedBundleProducts();
  const bundleTotals = calculateBundleTotals(product, bundleProducts);
  const orderTotal = bundleTotals.final;
  const order = {
    id: `preview_${Date.now()}`,
    totalPrice: orderTotal,
    paymentType: form.get("paymentType"),
    customerType: form.get("customerType"),
    lineItems: [
      {
        productId: product.id,
        title: product.title,
        quantity: 1,
        price: product.price
      }
    ].concat(
      bundleProducts.map((item) => ({
        productId: item.id,
        title: item.title,
        quantity: 1,
        price: item.price,
        bundleAddon: true
      }))
    )
  };

  setJourneyStage("checkout");
  selectors.checkoutResult.className = "checkout-result checkout-loading";
  selectors.checkoutResult.innerHTML = `
    <div class="loader-ring"></div>
    <strong>Checkout is being created</strong>
    <span>Customer will pay ${currency.format(order.totalPrice)} for this bundle.</span>
  `;
  await api("/api/events", {
    method: "POST",
    body: {
      type: "bundle_checkout",
      campaignId: "storefront_bundle",
      orderId: order.id,
      productId: product.id,
      revenue: order.totalPrice,
      metadata: {
        mainProduct: product.title,
        bundleProducts: bundleProducts.map((item) => item.title),
        discount: bundleTotals.discount,
        profit: bundleTotals.profit
      }
    }
  });
  await wait(650);
  const offer = await api("/api/offer", { method: "POST", body: order });
  renderCheckoutResult(offer, order, bundleTotals);
  await loadState();
});

document.querySelector("#aiSuggestButton").addEventListener("click", async () => {
  const selectedProduct = document.querySelector("#previewProductSelect").value || state.products[0]?.id;
  const suggestion = await api("/api/ai/suggest-campaign", {
    method: "POST",
    body: { productId: selectedProduct }
  });

  selectors.aiSuggestion.textContent = [
    `Recommended campaign: ${suggestion.name}`,
    `When customer buys: ${findProduct(suggestion.trigger.productId).title}`,
    `Show this product: ${findProduct(suggestion.offer.productId).title}`,
    `Suggested discount: ${suggestion.discount.value}%`,
    ``,
    `Customer-facing words`,
    `Headline: ${suggestion.design.headline}`,
    `Description: ${suggestion.design.description}`,
    `Button: ${suggestion.design.cta}`,
    ``,
    `Why this makes sense`,
    `${suggestion.ai.reason}`,
    `Decision score: ${suggestion.score.toFixed(1)}`
  ].join("\n");

  showToast("AI campaign suggestion generated.");
  document.querySelector('[data-section="automation"]').click();
});

document.querySelector("#resetDemoButton").addEventListener("click", async () => {
  await api("/api/reset-demo", { method: "POST", body: {} });
  selectors.checkoutResult.className = "checkout-result";
  selectors.checkoutResult.textContent = "Add a product bundle to cart to review the final price.";
  showToast("Store data reset.");
  await loadState();
});

async function loadState() {
  const data = await api("/api/state");
  state.products = data.products;
  state.campaigns = data.campaigns;
  state.analytics = data.analytics;
  state.events = data.events;

  if (window.location.pathname.startsWith("/products/")) {
    renderCatalogProductPage();
    return;
  }

  if (window.location.pathname.startsWith("/storefront/product/")) {
    renderStorefrontProductPage();
    return;
  }

  selectors.shopName.textContent = data.shop.name;
  selectors.shopDomain.textContent = data.shop.domain;

  populateProductSelects();
  renderDashboard();
  renderCampaigns();
  renderProducts();
  renderAnalytics();
  syncCampaignForm();
  renderProductChoiceCards();
  renderStoreSimulator();
}

function renderDashboard() {
  const analytics = state.analytics;
  const totalRevenue = Number(analytics.revenue || 0) + Number(analytics.bundleRevenue || 0);
  selectors.metricViews.textContent = currency.format(analytics.bundleProfit || 0);
  selectors.metricClicks.textContent = analytics.clicks;
  selectors.metricPurchases.textContent = analytics.bundleCheckouts || 0;
  selectors.metricRevenue.textContent = currency.format(totalRevenue);
  selectors.metricRevenuePerView.textContent = `${currency.format(analytics.bundleDiscount || 0)} customer savings shown`;
  selectors.metricClicks.textContent = `${analytics.conversionRate}%`;
  selectors.metricCtr.textContent = `${analytics.clicks} clicks / ${analytics.views} views`;
  selectors.metricActive.textContent = `${state.campaigns.filter((campaign) => campaign.status === "active").length} active campaigns`;
  selectors.conversionRate.textContent = `${analytics.conversionRate}% claim rate`;

  selectors.campaignPerformance.innerHTML = analytics.campaigns
    .map(
      (campaign) => `
        <tr>
          <td>${escapeHtml(campaign.campaignName)}</td>
          <td>${campaign.views}</td>
          <td>${campaign.clicks} <span class="muted-cell">${campaign.ctr}%</span></td>
          <td>${campaign.purchases} <span class="muted-cell">${campaign.conversionRate}%</span></td>
          <td>${currency.format(campaign.revenue)}</td>
        </tr>
      `
    )
    .join("");

  renderDecisionBoard(analytics);
}

function renderAnalytics() {
  const analytics = state.analytics;
  const aov = analytics.purchases ? Math.round(analytics.revenue / analytics.purchases) : 0;
  const totalRevenue = Number(analytics.revenue || 0) + Number(analytics.bundleRevenue || 0);
  selectors.analyticsRevenue.textContent = currency.format(totalRevenue);
  selectors.analyticsAov.textContent = currency.format(aov);
  selectors.analyticsRpv.textContent = currency.format(analytics.revenuePerView);

  const maxRevenue = Math.max(1, ...analytics.campaigns.map((campaign) => campaign.revenue));
  selectors.analyticsBars.innerHTML = analytics.campaigns
    .map((campaign) => {
      const width = Math.max(2, Math.round((campaign.revenue / maxRevenue) * 100));
      return `
        <article class="bar-row">
          <div class="bar-head">
            <strong>${escapeHtml(campaign.campaignName)}</strong>
            <span>${currency.format(campaign.revenue)}</span>
          </div>
          <div class="bar-track"><span style="width:${width}%"></span></div>
          <small>${campaign.views} views - ${campaign.clicks} clicks - ${campaign.purchases} sold - ${campaign.ctr}% CTR</small>
        </article>
      `;
    })
    .join("");

  const visibleEvents = (state.events || []).filter((event) => state.eventFilter === "all" || event.type === state.eventFilter);
  selectors.eventList.innerHTML = visibleEvents
    .slice(0, 8)
    .map((event) => {
      const campaign = state.campaigns.find((item) => item.id === event.campaignId);
      return `
        <article class="event-row">
          <b>${escapeHtml(event.type)}</b>
          <span>${escapeHtml(campaign?.name || event.campaignId)} - ${currency.format(event.revenue || 0)}</span>
        </article>
      `;
    })
    .join("") || `<article class="event-row"><b>No matching events</b><span>Try a different event filter.</span></article>`;
}

function renderCampaigns() {
  selectors.campaignCount.textContent = `${state.campaigns.length} campaigns`;
  selectors.campaignList.innerHTML = state.campaigns
    .map((campaign) => {
      const triggerLabel = describeTrigger(campaign.trigger);
      const offerLabel = describeOffer(campaign.offer);
      return `
        <article class="campaign-item">
          <div>
            <strong>${escapeHtml(campaign.name)}</strong>
            <span>${triggerLabel} -> ${offerLabel}</span>
            <small>${escapeHtml(campaign.design.headline)}</small>
          </div>
          <div>
            <span class="status-pill">${campaign.status}</span>
            <span class="discount-pill">${describeDiscount(campaign.discount)}</span>
            <div class="campaign-actions">
              <button data-action="preview" data-id="${campaign.id}" type="button">Preview</button>
              <button data-action="toggle" data-id="${campaign.id}" type="button">${campaign.status === "active" ? "Pause" : "Activate"}</button>
              <button data-action="delete" data-id="${campaign.id}" type="button">Delete</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  selectors.campaignList.querySelectorAll("button[data-action]").forEach((button) => {
    button.addEventListener("click", async () => {
      const id = button.dataset.id;
      if (button.dataset.action === "preview") {
        const campaign = state.campaigns.find((item) => item.id === id);
        jumpCampaignToPreview(campaign);
        return;
      }
      if (button.dataset.action === "toggle") {
        await api(`/api/campaigns/${id}/toggle`, { method: "POST", body: {} });
        showToast("Campaign status updated.");
      } else {
        await api(`/api/campaigns/${id}`, { method: "DELETE" });
        showToast("Campaign deleted with its analytics.");
      }
      await loadState();
    });
  });
}

function renderProducts() {
  selectors.productList.innerHTML = state.products
    .map(
      (product) => `
        <article class="product-item">
          <img src="${product.image}" alt="${escapeHtml(product.title)}" />
          <div>
            <strong>${escapeHtml(product.title)}</strong>
            <span>${currency.format(product.price)} - ${product.rating}/5 - ${product.inventory} in stock - ${product.marginPercent}% margin</span>
          </div>
        </article>
      `
    )
    .join("");
}

function renderProductChoiceCards() {
  if (!selectors.productChoiceGrid || !state.products.length) return;

  selectors.productChoiceGrid.innerHTML = state.products
    .map(
      (product) => `
        <button class="product-choice" data-product-id="${product.id}" type="button">
          <img src="${product.image}" alt="${escapeHtml(product.title)}" />
          <span>
            <b>${escapeHtml(product.title)}</b>
            <small>${currency.format(product.price)} - ${product.category || product.collections[0] || "Catalog"}</small>
          </span>
        </button>
      `
    )
    .join("");

  selectors.productChoiceGrid.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      const productId = button.dataset.productId;
      const product = findProduct(productId);
      window.location.assign(`/products/${product.handle}`);
    });
  });

  syncProductChoiceCards(document.querySelector("#previewProductSelect").value);
}

function renderStoreSimulator() {
  if (!state.products.length || !selectors.simProductTitle) return;

  const selectedId = document.querySelector("#previewProductSelect").value || state.products[0].id;
  const product = findProduct(selectedId) || state.products[0];
  const recommendations = getRecommendations(product);
  const bundleCandidates = recommendations.slice(0, 3);
  const photos = product.photos?.length ? product.photos : [product.image];

  selectors.simProductImage.src = product.image;
  selectors.simProductImage.alt = product.title;
  selectors.simProductCategory.textContent = product.category || "Home Decor";
  selectors.simProductTitle.textContent = product.title;
  selectors.simProductDescription.textContent = product.description || product.subtitle || "";
  selectors.simProductPrice.textContent = currency.format(product.price);
  selectors.simProductCompare.textContent = product.compareAtPrice ? currency.format(product.compareAtPrice) : "";
  selectors.simProductMeta.textContent = `${product.rating}/5 rating - ${product.reviews} reviews - ships in ${product.deliveryDays} days`;
  selectors.productFeatures.innerHTML = (product.features || [])
    .map((feature) => `<span>${escapeHtml(feature)}</span>`)
    .join("");
  selectors.galleryThumbs.innerHTML = photos
    .map(
      (photo, index) => `
        <button class="${index === 0 ? "active" : ""}" data-photo="${photo}" type="button">
          <img src="${photo}" alt="${escapeHtml(product.title)} view ${index + 1}" />
        </button>
      `
    )
    .join("");
  selectors.galleryThumbs.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      selectors.simProductImage.src = button.dataset.photo;
      selectors.galleryThumbs.querySelectorAll("button").forEach((item) => item.classList.toggle("active", item === button));
    });
  });

  if (!state.bundleSelected.size) {
    bundleCandidates.slice(0, 2).forEach((item) => state.bundleSelected.add(item.id));
  }

  selectors.bundleItems.innerHTML = bundleCandidates
    .map((item) => {
      const checked = state.bundleSelected.has(item.id) ? "checked" : "";
      return `
        <label class="bundle-item">
          <input type="checkbox" value="${item.id}" ${checked} />
          <img src="${item.image}" alt="${escapeHtml(item.title)}" />
          <span>
            <b>${escapeHtml(item.title)}</b>
            <small>${currency.format(item.price)} - ${item.rating}/5 - recommended add-on</small>
          </span>
        </label>
      `;
    })
    .join("");

  selectors.bundleItems.querySelectorAll("input[type='checkbox']").forEach((input) => {
    input.addEventListener("change", () => {
      if (input.checked) {
        state.bundleSelected.add(input.value);
      } else {
        state.bundleSelected.delete(input.value);
      }
      renderBundleSummary(product);
      setJourneyStage(state.bundleSelected.size ? "checkout" : "pick");
    });
  });

  selectors.recommendedProducts.innerHTML = recommendations
    .slice(0, 4)
    .map(
      (item) => `
        <button class="recommended-product" data-product-id="${item.id}" type="button">
          <img src="${item.image}" alt="${escapeHtml(item.title)}" />
          <span>
            <b>${escapeHtml(item.title)}</b>
            <small>${currency.format(item.price)} - ${sharedSignal(product, item)}</small>
          </span>
        </button>
      `
    )
    .join("");

  selectors.recommendedProducts.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector("#previewProductSelect").value = button.dataset.productId;
      state.bundleSelected.clear();
      syncProductChoiceCards(button.dataset.productId);
      renderStoreSimulator();
      selectors.productPagePanel.classList.add("active");
      selectors.productPagePanel.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  renderBundleSummary(product);
}

function renderBundleSummary(product) {
  const bundleProducts = getSelectedBundleProducts();
  const totals = calculateBundleTotals(product, bundleProducts);
  document.querySelector("#simOrderTotal").value = totals.final;

  selectors.bundleSummary.innerHTML = `
    <div><span>Main product</span><b>${currency.format(product.price)}</b></div>
    <div><span>${bundleProducts.length} bundle add-on${bundleProducts.length === 1 ? "" : "s"}</span><b>${currency.format(totals.addons)}</b></div>
    <div><span>Bundle discount</span><b>-${currency.format(totals.discount)}</b></div>
    <div class="bundle-total"><span>Customer pays</span><b>${currency.format(totals.final)}</b></div>
    <small>${bundleProducts.length ? `The customer saves ${currency.format(totals.discount)} before checkout, then may still see a Thank You page offer after purchase.` : "Select add-ons to see the bundle discount before checkout."}</small>
  `;
}

function getSelectedBundleProducts() {
  return state.products.filter((product) => state.bundleSelected.has(product.id));
}

function calculateBundleTotals(product, bundleProducts) {
  const addons = bundleProducts.reduce((total, item) => total + item.price, 0);
  const rate = bundleProducts.length >= 2 ? 0.15 : bundleProducts.length === 1 ? 0.1 : 0;
  const discount = Math.round(addons * rate);
  const profit = Math.round(
    product.price * (product.marginPercent / 100) +
      bundleProducts.reduce((total, item) => total + item.price * (item.marginPercent / 100), 0) -
      discount
  );
  return {
    addons,
    discount,
    profit: Math.max(0, profit),
    final: product.price + addons - discount
  };
}

function renderCatalogProductPage() {
  const handle = window.location.pathname.split("/").filter(Boolean).pop();
  const product = state.products.find((item) => item.handle === handle) || state.products[0];
  const recommendations = getRecommendations(product);
  const bundleCandidates = recommendations.slice(0, 3);
  const photos = product.photos?.length ? product.photos : [product.image];
  const selectedAddons = new Set(bundleCandidates.slice(0, 2).map((item) => item.id));
  let cartOpen = false;
  let orderPlaced = false;

  document.body.innerHTML = `
    <main class="catalog-product-page">
      <header class="storefront-top">
        <a class="primary-link" href="/">THANKYOUBOOST Store</a>
      <span>Premium home decor and gifting essentials</span>
      </header>

      <section class="catalog-product-shell">
        <div class="product-gallery">
          <img id="catalogMainImage" src="${product.image}" alt="${escapeHtml(product.title)}" />
          <div class="gallery-thumbs" id="catalogGalleryThumbs">
            ${photos
              .map(
                (photo, index) => `
                  <button class="${index === 0 ? "active" : ""}" data-photo="${photo}" type="button">
                    <img src="${photo}" alt="${escapeHtml(product.title)} view ${index + 1}" />
                  </button>
                `
              )
              .join("")}
          </div>
        </div>

        <div class="product-info">
          <span class="store-label">${escapeHtml(product.category || "Home Decor")}</span>
          <h1>${escapeHtml(product.title)}</h1>
          <p>${escapeHtml(product.description || product.subtitle || "")}</p>
          <div class="price-row">
            <strong>${currency.format(product.price)}</strong>
            <span class="compare-price">${currency.format(product.compareAtPrice || product.price)}</span>
            <span class="rating-pill">${product.rating}/5 from ${product.reviews} reviews</span>
          </div>
          <div class="product-features">
            ${(product.features || []).map((feature) => `<span>${escapeHtml(feature)}</span>`).join("")}
          </div>
          <div class="assurance-grid">
            <div><b>Delivery</b><span>Ships in ${product.deliveryDays} days</span></div>
            <div><b>Stock</b><span>${product.inventory} units available</span></div>
            <div><b>Category</b><span>${escapeHtml(product.category || "Home Decor")}</span></div>
          </div>
        </div>
      </section>

      <section class="catalog-offer-section">
        <div class="panel-heading tight">
          <h2>Bundle offers</h2>
          <span>Complete the look and save more</span>
        </div>
        <div class="bundle-items" id="catalogBundleItems">
          ${bundleCandidates
            .map(
              (item) => `
                <label class="bundle-item">
                  <input type="checkbox" value="${item.id}" ${selectedAddons.has(item.id) ? "checked" : ""} />
                  <img src="${item.image}" alt="${escapeHtml(item.title)}" />
                  <span>
                    <b>${escapeHtml(item.title)}</b>
                    <small>${currency.format(item.price)} - ${sharedSignal(product, item)}</small>
                  </span>
                </label>
              `
            )
            .join("")}
        </div>
        <button class="primary-button bounce-button" id="addToCartButton" type="button">Add Selected Bundle to Cart</button>
      </section>

      <section class="catalog-offer-section">
        <div class="panel-heading tight">
          <h2>Recommended products</h2>
          <span>Frequently paired with this style</span>
        </div>
        <div class="recommended-products product-recommendation-grid">
          ${recommendations
            .slice(0, 5)
            .map(
              (item) => `
                <button class="recommended-product ${selectedAddons.has(item.id) ? "selected" : ""}" data-product-id="${item.id}" type="button">
                  <img src="${item.image}" alt="${escapeHtml(item.title)}" />
                  <span>
                    <b>${escapeHtml(item.title)}</b>
                    <small>${currency.format(item.price)} - ${sharedSignal(product, item)}</small>
                  </span>
                  <em>${selectedAddons.has(item.id) ? "Added" : "Add"}</em>
                </button>
              `
            )
            .join("")}
        </div>
      </section>

      <section class="cart-review-panel" id="cartReviewPanel">
        <div class="panel-heading tight">
          <h2>Cart</h2>
          <span>Your selected items and savings</span>
        </div>
        <div id="cartSummary">Add products to cart to see the discount.</div>
      </section>
    </main>
  `;

  const syncSelectedUi = () => {
    document.querySelectorAll("#catalogBundleItems input").forEach((input) => {
      input.checked = selectedAddons.has(input.value);
      input.closest(".bundle-item")?.classList.toggle("selected", input.checked);
    });

    document.querySelectorAll(".recommended-product").forEach((button) => {
      const selected = selectedAddons.has(button.dataset.productId);
      button.classList.toggle("selected", selected);
      const status = button.querySelector("em");
      if (status) status.textContent = selected ? "Added" : "Add";
    });
  };

  const updateSelection = (productId, selected) => {
    if (selected) selectedAddons.add(productId);
    else selectedAddons.delete(productId);
    orderPlaced = false;
    syncSelectedUi();
    if (cartOpen) renderCart();
  };

  const renderCart = () => {
    const addons = state.products.filter((item) => selectedAddons.has(item.id));
    const totals = calculateBundleTotals(product, addons);
    const hasAddons = addons.length > 0;
    document.querySelector("#cartSummary").innerHTML = `
      <div class="cart-lines">
        <div><span>${escapeHtml(product.title)}</span><b>${currency.format(product.price)}</b></div>
        ${
          hasAddons
            ? addons.map((item) => `<div><span>${escapeHtml(item.title)}</span><b>${currency.format(item.price)}</b></div>`).join("")
            : `<div><span>No add-ons selected</span><b>${currency.format(0)}</b></div>`
        }
        <div><span>Subtotal</span><b>${currency.format(product.price + totals.addons)}</b></div>
        <div><span>Bundle discount</span><b>-${currency.format(totals.discount)}</b></div>
        <div class="bundle-total"><span>You pay</span><b>${currency.format(totals.final)}</b></div>
      </div>
      <button class="primary-button bounce-button" id="buyNowButton" type="button" ${orderPlaced ? "disabled" : ""}>${orderPlaced ? "Order Placed" : "Buy Now"}</button>
      <p class="storefront-note" id="buyMessage"></p>
    `;

    document.querySelector("#buyNowButton").addEventListener("click", async () => {
      const button = document.querySelector("#buyNowButton");
      button.disabled = true;
      const orderId = `buy_${Date.now()}`;
      await api("/api/events", {
        method: "POST",
        body: {
          type: "bundle_checkout",
          campaignId: "storefront_bundle",
          orderId,
          productId: product.id,
          revenue: totals.final,
          metadata: {
            mainProduct: product.title,
            bundleProducts: addons.map((item) => item.title),
            discount: totals.discount,
            profit: totals.profit
          }
        }
      });
      orderPlaced = true;
      button.textContent = "Order Placed";
      document.querySelector("#buyMessage").textContent =
        `Order placed successfully. Your bundle discount of ${currency.format(totals.discount)} has been applied.`;
    });
  };

  document.querySelectorAll("#catalogGalleryThumbs button").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelector("#catalogMainImage").src = button.dataset.photo;
      document.querySelectorAll("#catalogGalleryThumbs button").forEach((item) => item.classList.toggle("active", item === button));
    });
  });

  document.querySelectorAll("#catalogBundleItems input").forEach((input) => {
    input.addEventListener("change", () => {
      updateSelection(input.value, input.checked);
    });
  });

  document.querySelector("#addToCartButton").addEventListener("click", () => {
    cartOpen = true;
    renderCart();
    document.querySelector("#cartReviewPanel").classList.add("active");
    document.querySelector("#cartReviewPanel").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  document.querySelectorAll(".recommended-product").forEach((button) => {
    button.addEventListener("click", () => {
      if (!cartOpen) {
        cartOpen = true;
        document.querySelector("#cartReviewPanel").classList.add("active");
        document.querySelector("#cartReviewPanel").scrollIntoView({ behavior: "smooth", block: "center" });
      }
      updateSelection(button.dataset.productId, !selectedAddons.has(button.dataset.productId));
    });
  });

  syncSelectedUi();
}

function getRecommendations(product) {
  return state.products
    .filter((item) => item.id !== product.id)
    .map((item) => ({ item, score: recommendationScore(product, item) }))
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.item);
}

function recommendationScore(product, item) {
  const tagScore = item.tags.filter((tag) => product.tags.includes(tag)).length * 10;
  const collectionScore = item.collections.filter((collection) => product.collections.includes(collection)).length * 14;
  const priceFit = item.price <= product.price ? 8 : 2;
  const addonFit = item.tags.includes("addon") || item.tags.includes("impulse") ? 8 : 0;
  return tagScore + collectionScore + priceFit + addonFit + item.rating;
}

function sharedSignal(product, item) {
  const sharedCollection = item.collections.find((collection) => product.collections.includes(collection));
  const sharedTag = item.tags.find((tag) => product.tags.includes(tag));
  if (sharedCollection) return `${sharedCollection.replace(/-/g, " ")} match`;
  if (sharedTag) return `${sharedTag.replace(/-/g, " ")} match`;
  return "popular add-on";
}

function syncProductChoiceCards(productId) {
  selectors.productChoiceGrid?.querySelectorAll(".product-choice").forEach((button) => {
    button.classList.toggle("active", button.dataset.productId === productId);
  });
}

function renderCheckoutResult(offer, order, bundleTotals) {
  window.clearInterval(countdownInterval);
  selectors.checkoutResult.className = "checkout-result success";

  if (!offer.found) {
    selectors.checkoutResult.innerHTML = `
      <strong>Bundle checkout added to Analysis</strong>
        <span>Your bundle price is ${currency.format(order.totalPrice)} after discount.</span>
    `;
    return;
  }

  selectors.checkoutResult.innerHTML = `
    <strong>Bundle checkout added to Analysis</strong>
    <span>Your bundle price is ${currency.format(order.totalPrice)} after discount. A related offer is ready: ${escapeHtml(offer.offerProduct.title)}.</span>
  `;
}

function startCountdown(totalSeconds) {
  let seconds = totalSeconds;
  const label = document.querySelector("#countdownLabel");
  const render = () => {
    if (!label) return;
    const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");
    label.textContent = `Offer window ${mins}:${secs}`;
    seconds = Math.max(0, seconds - 1);
  };
  render();
  countdownInterval = window.setInterval(render, 1000);
}

function setJourneyStage(stage) {
  return stage;
}

function jumpCampaignToPreview(campaign) {
  if (!campaign) return;
  let productId = campaign.trigger.productId;
  if (!productId && campaign.trigger.type === "collection") {
    productId = state.products.find((product) => product.collections.includes(campaign.trigger.collection))?.id;
  }
  if (!productId && campaign.trigger.type === "tag") {
    productId = state.products.find((product) => product.tags.includes(campaign.trigger.tag))?.id;
  }
  if (productId) {
    const product = findProduct(productId);
    document.querySelector("#previewProductSelect").value = productId;
    document.querySelector('input[name="totalPrice"]').value = campaign.trigger.min || product?.price || 2499;
    syncProductChoiceCards(productId);
  }
  document.querySelector('[data-section="products"]').click();
  selectors.productPagePanel.classList.add("active");
  showToast("Preview loaded with this campaign trigger.");
}

function wait(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function buildTriggerFromForm(form, triggerType, triggerProduct) {
  if (triggerType === "collection") {
    return { type: "collection", collection: String(form.get("triggerCollection") || "").trim() };
  }
  if (triggerType === "tag") {
    return { type: "tag", tag: String(form.get("triggerTag") || "").trim() };
  }
  if (triggerType === "order_value") {
    return { type: "order_value", min: Number(form.get("triggerOrderValue") || 0) };
  }
  return { type: "product", productId: triggerProduct.id };
}

function syncCampaignForm() {
  const triggerType = document.querySelector("#triggerTypeSelect").value;
  document.querySelectorAll(".trigger-field").forEach((field) => {
    field.classList.toggle("hidden", field.dataset.triggerField !== triggerType);
  });

  const discountType = document.querySelector("#discountTypeSelect").value;
  const discountInput = document.querySelector('input[name="discountValue"]');
  discountInput.disabled = discountType === "free_shipping";
  discountInput.value = discountType === "free_shipping" ? "0" : discountInput.value || "20";
  discountInput.max = discountType === "percentage" ? "80" : "10000";
}

function renderStorefrontProductPage() {
  const handle = window.location.pathname.split("/").filter(Boolean).pop();
  const params = new URLSearchParams(window.location.search);
  const product = state.products.find((item) => item.handle === handle);
  const campaign = state.campaigns.find((item) => item.id === params.get("utm_campaign"));
  const discountCode = params.get("discount") || "PRIVATE";
  const orderId = params.get("orderId") || "preview_order";

  if (!product || !campaign) {
    document.body.innerHTML = `
      <main class="storefront-page">
        <section class="storefront-card">
          <h1>Offer not available</h1>
          <p>This discounted product link is no longer available.</p>
          <a class="primary-link" href="/">Back to dashboard</a>
        </section>
      </main>
    `;
    return;
  }

  const discountedPrice = calculateDiscountedPrice(product.price, campaign.discount);
  document.body.innerHTML = `
    <main class="storefront-page">
      <header class="storefront-top">
        <a class="primary-link" href="/">THANKYOUBOOST Store</a>
        <span>Secure post-order offer</span>
      </header>
      <section class="storefront-card">
        <div class="storefront-gallery">
          <img src="${product.image}" alt="${escapeHtml(product.title)}" />
          <div class="mini-gallery">
            <span></span><span></span><span></span>
          </div>
        </div>
        <div class="storefront-copy">
          <div class="offer-meta">
            <span class="discount-pill">${escapeHtml(discountCode)}</span>
            <span class="rating-pill">${product.rating}/5 from ${product.reviews} reviews</span>
          </div>
          <h1>${escapeHtml(product.title)}</h1>
          <p>${escapeHtml(campaign.design.description)}</p>
          <div class="price-row">
            <strong>${currency.format(discountedPrice)}</strong>
            <span class="compare-price">${currency.format(product.compareAtPrice || product.price)}</span>
            <span class="saving">${currency.format((product.compareAtPrice || product.price) - discountedPrice)} saved</span>
          </div>
          <div class="offer-box">
            <b>${escapeHtml(campaign.design.urgency)}</b>
            <span>Code ${escapeHtml(discountCode)} is already attached to this checkout flow.</span>
          </div>
          <div class="assurance-grid">
            <div><b>Delivery</b><span>Ships in ${product.deliveryDays} days</span></div>
            <div><b>Stock</b><span>${product.inventory} units available</span></div>
            <div><b>Support</b><span>Help available after purchase</span></div>
          </div>
          <button class="primary-button" id="completeSecondPurchase">Complete Discounted Purchase</button>
          <a class="primary-link" href="/">Back to dashboard</a>
          <p class="storefront-note" id="purchaseMessage"></p>
        </div>
      </section>
    </main>
  `;

  document.querySelector("#completeSecondPurchase").addEventListener("click", async () => {
    await api("/api/events", {
      method: "POST",
      body: {
        type: "purchase",
        campaignId: campaign.id,
        orderId: `${orderId}_second`,
        productId: product.id,
        revenue: discountedPrice,
        metadata: { discountCode }
      }
    });

    document.querySelector("#purchaseMessage").textContent =
      `Second purchase attributed to ${campaign.name} for ${currency.format(discountedPrice)}.`;
    document.querySelector("#completeSecondPurchase").disabled = true;
  });
}

function renderDecisionBoard(analytics) {
  const best = [...analytics.campaigns].sort((a, b) => b.revenue - a.revenue)[0];
  const lowViewCampaign = analytics.campaigns.find((campaign) => campaign.views === 0);
  const checks = [
    {
      title: best?.revenue ? "Keep the best offer visible" : "Get the first live signal",
      detail: best?.revenue
        ? `${best.campaignName} is leading with ${currency.format(best.revenue)} attributed revenue.`
        : "Render the Thank You preview and complete one test purchase to verify attribution."
    },
    {
      title: analytics.ctr >= 8 ? "Copy is attracting clicks" : "Improve the first line",
      detail: analytics.ctr >= 8
        ? `${analytics.ctr}% click rate is healthy for a post-order placement.`
        : "Use direct words: what fits the order, what the customer saves, and why it is relevant."
    },
    {
      title: lowViewCampaign ? "Some offers need traffic" : "All campaigns have activity",
      detail: lowViewCampaign
        ? `${lowViewCampaign.campaignName} has no views yet. Test its trigger product or lower its priority.`
        : "Every active campaign has at least one impression in the current data."
    },
    {
      title: "Production readiness",
      detail: "Next production step is Shopify OAuth, Admin GraphQL discounts, and the Thank You UI Extension."
    }
  ];

  selectors.decisionBoard.innerHTML = checks
    .map((item) => `<div><b>${escapeHtml(item.title)}</b><span>${escapeHtml(item.detail)}</span></div>`)
    .join("");
}

function populateProductSelects() {
  const options = state.products
    .map((product) => `<option value="${product.id}">${escapeHtml(product.title)}</option>`)
    .join("");

  ["triggerProductSelect", "offerProductSelect", "previewProductSelect"].forEach((id) => {
    const select = document.querySelector(`#${id}`);
    if (!select.dataset.ready || select.children.length !== state.products.length) {
      select.innerHTML = options;
      select.dataset.ready = "true";
    }
  });

  document.querySelector("#offerProductSelect").value = "prod_shiva_dome";
}

function describeTrigger(trigger) {
  if (trigger.type === "product") return `Bought ${findProduct(trigger.productId)?.title || "product"}`;
  if (trigger.type === "collection") return `Bought from ${trigger.collection}`;
  if (trigger.type === "tag") return `Bought product tagged ${trigger.tag}`;
  if (trigger.type === "order_value") return `Order above ${currency.format(trigger.min || 0)}`;
  return trigger.type;
}

function describeOffer(offer) {
  if (offer.type === "product") return findProduct(offer.productId)?.title || "product";
  if (offer.type === "collection") return `product from ${offer.collection}`;
  if (offer.type === "ai") return "AI-picked product";
  return offer.type;
}

function describeDiscount(discount) {
  if (discount.type === "percentage") return `${discount.value}% off`;
  if (discount.type === "fixed") return `${currency.format(discount.value)} off`;
  if (discount.type === "free_shipping") return "Free shipping";
  return "Private offer";
}

function calculateDiscountedPrice(price, discount) {
  if (discount.type === "percentage") return Math.round(price * (1 - discount.value / 100));
  if (discount.type === "fixed") return Math.max(0, price - discount.value);
  return price;
}

function findProduct(productId) {
  return state.products.find((product) => product.id === productId);
}

async function api(path, options = {}) {
  const response = await fetch(path, {
    method: options.method || "GET",
    headers: { "content-type": "application/json" },
    body: options.body ? JSON.stringify(options.body) : undefined
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}

function showToast(message) {
  selectors.toast.textContent = message;
  selectors.toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => {
    selectors.toast.classList.remove("show");
  }, 3000);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

loadState().catch((error) => {
  console.error(error);
  showToast("Could not load app state.");
});
