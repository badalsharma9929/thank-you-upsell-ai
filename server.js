import { createServer } from "node:http";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import { dirname, extname, join, normalize } from "node:path";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
import { chooseOffer, createInitialState, generateCampaignSuggestion, summarizeAnalytics } from "./src/rule-engine.js";

const rootDir = fileURLToPath(new URL(".", import.meta.url));
const publicDir = join(rootDir, "public");
const dataDir = join(rootDir, "data");
const dbPath = process.env.VERCEL ? join(tmpdir(), "thank-you-upsell-ai-db.json") : join(dataDir, "db.json");
const port = Number(process.env.PORT || 4173);

const contentTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg"
};

async function ensureDb() {
  const dbDir = dirname(dbPath);
  if (!existsSync(dbDir)) {
    await mkdir(dbDir, { recursive: true });
  }

  if (!existsSync(dbPath)) {
    await writeFile(dbPath, JSON.stringify(createInitialState(), null, 2));
  }
}

async function readDb() {
  await ensureDb();
  const raw = await readFile(dbPath, "utf-8");
  return JSON.parse(raw);
}

async function writeDb(db) {
  db.updatedAt = new Date().toISOString();
  await writeFile(dbPath, JSON.stringify(db, null, 2));
}

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }

  if (!chunks.length) {
    return {};
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf-8"));
  } catch {
    return {};
  }
}

function sendJson(res, status, payload) {
  res.writeHead(status, { "content-type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function notFound(res) {
  sendJson(res, 404, { error: "Not found" });
}

function buildDiscountCode(campaign, order) {
  const suffix = String(order?.id || Date.now()).replace(/\D/g, "").slice(-5) || "00001";
  return `${campaign.discount.codePrefix}-${suffix}`.toUpperCase();
}

function buildDestination(campaign, offerProduct, discountCode, order) {
  const base = campaign.destination.url || `/storefront/product/${offerProduct.handle}`;
  const separator = base.includes("?") ? "&" : "?";
  return `${base}${separator}discount=${encodeURIComponent(discountCode)}&utm_source=thank_you_upsell_ai&utm_campaign=${encodeURIComponent(campaign.id)}&orderId=${encodeURIComponent(order?.id || "preview_order")}`;
}

async function trackEvent(db, event) {
  const tracked = {
    id: `evt_${Date.now()}_${Math.random().toString(16).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    ...event
  };
  db.events.unshift(tracked);
  db.events = db.events.slice(0, 500);
  await writeDb(db);
  return tracked;
}

async function handleApi(req, res, pathname) {
  const db = await readDb();

  if (req.method === "GET" && pathname === "/api/state") {
    sendJson(res, 200, {
      ...db,
      analytics: summarizeAnalytics(db)
    });
    return;
  }

  if (req.method === "GET" && pathname === "/api/analytics") {
    sendJson(res, 200, summarizeAnalytics(db));
    return;
  }

  if (req.method === "POST" && pathname === "/api/campaigns") {
    const body = await readBody(req);
    const now = new Date().toISOString();
    const campaign = {
      id: body.id || `camp_${Date.now()}`,
      name: body.name || "Untitled Campaign",
      status: body.status || "active",
      priority: Number(body.priority || 50),
      trigger: body.trigger || { type: "product", productId: "prod_ganesha_dome" },
      offer: body.offer || { type: "product", productId: "prod_shiva_dome" },
      discount: body.discount || { type: "percentage", value: 20, codePrefix: "PRIVATE20" },
      destination: body.destination || { type: "product", url: "" },
      design: body.design || {
        headline: "You unlocked a private offer",
        description: "Add this product today at a special post-purchase price.",
        cta: "Claim This Offer",
        urgency: "Available only on this page"
      },
      ai: body.ai || { enabled: false, reason: "Manual rule" },
      createdAt: now,
      updatedAt: now
    };
    db.campaigns.unshift(campaign);
    await writeDb(db);
    sendJson(res, 201, campaign);
    return;
  }

  if (req.method === "PUT" && pathname.startsWith("/api/campaigns/")) {
    const id = pathname.split("/").pop();
    const body = await readBody(req);
    const index = db.campaigns.findIndex((campaign) => campaign.id === id);

    if (index === -1) {
      notFound(res);
      return;
    }

    db.campaigns[index] = {
      ...db.campaigns[index],
      ...body,
      updatedAt: new Date().toISOString()
    };
    await writeDb(db);
    sendJson(res, 200, db.campaigns[index]);
    return;
  }

  if (req.method === "POST" && pathname.endsWith("/toggle") && pathname.startsWith("/api/campaigns/")) {
    const id = pathname.split("/").at(-2);
    const index = db.campaigns.findIndex((campaign) => campaign.id === id);

    if (index === -1) {
      notFound(res);
      return;
    }

    db.campaigns[index].status = db.campaigns[index].status === "active" ? "paused" : "active";
    db.campaigns[index].updatedAt = new Date().toISOString();
    await writeDb(db);
    sendJson(res, 200, db.campaigns[index]);
    return;
  }

  if (req.method === "DELETE" && pathname.startsWith("/api/campaigns/")) {
    const id = pathname.split("/").pop();
    const before = db.campaigns.length;
    db.campaigns = db.campaigns.filter((campaign) => campaign.id !== id);
    db.events = db.events.filter((event) => event.campaignId !== id);

    if (db.campaigns.length === before) {
      notFound(res);
      return;
    }

    await writeDb(db);
    sendJson(res, 200, { ok: true });
    return;
  }

  if (req.method === "POST" && pathname === "/api/offer") {
    const order = await readBody(req);
    const result = chooseOffer(db, order);

    if (!result) {
      sendJson(res, 200, {
        found: false,
        reason: "No active campaign matched this order."
      });
      return;
    }

    const discountCode = buildDiscountCode(result.campaign, order);
    const destination = buildDestination(result.campaign, result.offerProduct, discountCode, order);
    const payload = {
      found: true,
      campaign: result.campaign,
      purchasedProduct: result.purchasedProduct,
      offerProduct: result.offerProduct,
      discountCode,
      destination,
      reason: result.reason
    };

    await trackEvent(db, {
      type: "view",
      campaignId: result.campaign.id,
      orderId: order.id || "preview_order",
      productId: result.offerProduct.id,
      revenue: 0,
      metadata: { reason: result.reason }
    });

    sendJson(res, 200, payload);
    return;
  }

  if (req.method === "POST" && pathname === "/api/events") {
    const event = await readBody(req);
    const tracked = await trackEvent(db, event);
    sendJson(res, 201, tracked);
    return;
  }

  if (req.method === "POST" && pathname === "/api/ai/suggest-campaign") {
    const body = await readBody(req);
    sendJson(res, 200, generateCampaignSuggestion(db, body));
    return;
  }

  if (req.method === "POST" && pathname === "/api/reset-demo") {
    const next = createInitialState();
    await writeDb(next);
    sendJson(res, 200, next);
    return;
  }

  notFound(res);
}

async function serveStatic(req, res, pathname) {
  const requestedPath = pathname === "/" ? "/index.html" : pathname;
  const normalizedPath = normalize(requestedPath).replace(/^(\.\.[/\\])+/, "");
  const filePath = join(publicDir, normalizedPath);

  if (!filePath.startsWith(publicDir)) {
    notFound(res);
    return;
  }

  try {
    const file = await readFile(filePath);
    res.writeHead(200, {
      "content-type": contentTypes[extname(filePath)] || "application/octet-stream"
    });
    res.end(file);
  } catch {
    if (!extname(filePath)) {
      const fallback = await readFile(join(publicDir, "index.html"));
      res.writeHead(200, { "content-type": contentTypes[".html"] });
      res.end(fallback);
      return;
    }
    notFound(res);
  }
}

export async function handler(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`);

  try {
    if (url.pathname.startsWith("/api/")) {
      await handleApi(req, res, url.pathname);
      return;
    }

    await serveStatic(req, res, url.pathname);
  } catch (error) {
    console.error(error);
    sendJson(res, 500, { error: "Internal server error", detail: error.message });
  }
}

export default handler;

const isDirectRun = process.argv[1] && normalize(fileURLToPath(import.meta.url)) === normalize(process.argv[1]);

if (isDirectRun) {
  await ensureDb();
  createServer(handler).listen(port, () => {
    console.log(`Thank You Upsell AI is running at http://localhost:${port}`);
  });
}
