// Naseptavac adres: GET /api/adresa?q=Hlavni%20trida%2012 -> { ok, items: [{ id, label, line1, line2 }] }
const { searchAddresses } = require("./_lib/coverage");

const ALLOWED_HOST = /(^|\.)internetostrava\.cz$|\.vercel\.app$|^localhost(:\d+)?$/;
const WINDOW_MS = 60 * 1000;
const MAX_PER_WINDOW = 40;
const hitsByIp = new Map();

function allowedOrigin(request) {
  const source = request.headers.origin || request.headers.referer || "";
  try {
    return ALLOWED_HOST.test(new URL(source).host);
  } catch {
    return false;
  }
}

function rateLimited(request) {
  const ip = String(request.headers["x-forwarded-for"] || "").split(",")[0].trim() || "unknown";
  const now = Date.now();
  const entry = hitsByIp.get(ip);
  if (!entry || now - entry.start > WINDOW_MS) {
    hitsByIp.set(ip, { start: now, count: 1 });
    if (hitsByIp.size > 5000) hitsByIp.clear();
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

module.exports = async function handler(request, response) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return response.status(405).json({ ok: false, error: "method_not_allowed" });
  }
  if (!allowedOrigin(request)) {
    return response.status(403).json({ ok: false, error: "forbidden", items: [] });
  }
  if (rateLimited(request)) {
    return response.status(429).json({ ok: false, error: "rate_limited", items: [] });
  }

  const q = String((request.query && request.query.q) || "").trim().slice(0, 160);
  if (q.length < 3) {
    return response.status(200).json({ ok: true, items: [] });
  }

  try {
    const items = await searchAddresses(q, 6);
    response.setHeader("Cache-Control", "private, max-age=300");
    return response.status(200).json({ ok: true, items });
  } catch (error) {
    console.warn("[adresa] search failed:", error instanceof Error ? error.message : "unknown");
    return response.status(200).json({ ok: false, error: "upstream_failed", items: [] });
  }
};
