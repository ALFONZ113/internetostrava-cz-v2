// Overeni adresy a dostupnosti u poskytovatele site (server-only, do prohlizece nejde).
// Postup prevzaty z overdostupnost.cz: hledani adresy -> ID adresy -> nabidka na adrese.
// Token je v env ADDRESS_API_TOKEN (Vercel). Bez tokenu vse vraci prazdny/neovereny vysledek
// a formular funguje jako drive (rucni overeni).

const API_BASE = "https://www.poda.cz/api/v1";
const TIMEOUT_MS = 5000;

// Nase tarify (Ads nazvy). Ceny a nazvy zobrazuje stranka z HTML sablony, server vraci jen klice.
const OFFERS = [
  { key: "g2tv", minMbps: 2000, label: "Giga 2000 + TV" },
  { key: "g2tv10", minMbps: 2000, label: "Giga 2000 + TV 10 programů" },
  { key: "g5", minMbps: 5000, label: "Giga 5000" },
  { key: "g5tv10", minMbps: 5000, label: "Giga 5000 + TV 10 programů" }
];

function token() {
  return String(process.env.ADDRESS_API_TOKEN || "").trim();
}

async function call(path, init) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...init,
      headers: { Accept: "application/json", "x-dream-extauth-token": token(), ...(init.headers || {}) },
      signal: controller.signal
    });
    if (!res.ok) throw new Error(`upstream HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

function clean(value) {
  return String(value == null ? "" : value).trim();
}

function normalizeHit(hit) {
  const id = Number.parseInt(clean(hit && hit.idadr), 10);
  if (!Number.isFinite(id) || id <= 0) return null;
  const line1 = clean(hit.address_line_1);
  const city = clean(hit.mesto);
  const part = clean(hit.cast_obce);
  const zip = clean(hit.psc);
  let line2 = clean(hit.address_line_2);
  if (city && part && city.toLowerCase() === part.toLowerCase()) line2 = [city, zip].filter(Boolean).join(", ");
  if (!line2) {
    const locality = part && part.toLowerCase() !== city.toLowerCase() ? `${city} - ${part}` : city;
    line2 = [locality, zip].filter(Boolean).join(", ");
  }
  const label = [line1, line2].filter(Boolean).join(", ");
  if (!label) return null;
  return { id, label, line1: line1 || label, line2 };
}

async function searchAddresses(query, maxHits = 6) {
  const q = clean(query).slice(0, 160);
  if (q.length < 3 || !token()) return [];
  const data = await call("/search/address", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ search_text: q, max_hits: Math.min(Math.max(maxHits, 1), 8) })
  });
  const hits = Array.isArray(data && data.hits) ? data.hits : [];
  const seen = new Set();
  const out = [];
  for (const hit of hits) {
    const n = normalizeHit(hit);
    if (!n || seen.has(n.id)) continue;
    seen.add(n.id);
    out.push(n);
  }
  return out;
}

const fold = (v) => clean(v).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
const comparable = (v) => fold(v).replace(/\b(?:c\.?\s*[poe]\.?|cp|co|ce)\b/g, " ").replace(/[^a-z0-9/]+/g, " ").replace(/\s+/g, " ").trim();
const houseNumbers = (v) => Array.from(new Set(fold(v).replace(/\b\d{3}\s?\d{2}\b/g, " ").match(/\d+[a-z]?/g) || []));
const words = (v) => {
  const c = comparable(v).replace(/\b\d+[a-z]?(?:\/\d+[a-z]?)?\b/g, " ").trim();
  return c ? Array.from(new Set(c.split(" ").filter((w) => w.length >= 2))) : [];
};

// Rucne napsana adresa se bere jen pri jednoznacne shode s jedinym domem, nikdy "prvni vysledek".
function matchesStrictly(input, hit) {
  const a = comparable(input);
  const b = comparable(hit.label);
  if (a && (a === b || a === b.replace(/\b\d{5}\b/g, "").replace(/\s+/g, " ").trim())) return true;
  const nums = houseNumbers(input);
  const hitNums = houseNumbers(hit.line1);
  if (!nums.length || !hitNums.length || !nums.every((n) => hitNums.includes(n))) return false;
  const w = words(input);
  if (!w.length) return false;
  const hw = new Set(words(hit.label));
  return w.every((x) => hw.has(x));
}

function isOptical(type) {
  const t = clean(type).toUpperCase();
  return t.startsWith("GPON") || /^XGS(?:-?PON)?\b/.test(t) || t.startsWith("FTTH") || t.includes("OPT");
}

function downloadMbps(paramNet) {
  const m = clean(paramNet).match(/^(\d+)\s*\/\s*(\d+)$/);
  const n = m ? Number.parseInt(m[1], 10) : NaN;
  return Number.isFinite(n) && n > 0 ? n : 0;
}

// Prevede nabidku na adrese na nase tarify. Nazvy ani ceny z upstreamu se dal nepouzivaji.
function toOffers(items) {
  let maxOptical = 0;
  let anyService = false;
  for (const raw of Array.isArray(items) ? items : []) {
    if (!raw || typeof raw !== "object") continue;
    if (clean(raw.zobrazeni_web).toUpperCase() === "N") continue;
    anyService = true;
    if (isOptical(raw.typ_nabidky)) maxOptical = Math.max(maxOptical, downloadMbps(raw.param_net));
  }
  const offers = OFFERS.filter((o) => maxOptical >= o.minMbps);
  let status = "unavailable";
  if (offers.length) status = "optical";
  else if (anyService) status = "other";
  return { status, maxMbps: offers.length ? maxOptical : null, offers: offers.map((o) => o.key) };
}

async function coverageById(id) {
  const data = await call(`/coverage?id_adr=${encodeURIComponent(String(id))}`, { method: "GET" });
  if (!Array.isArray(data)) throw new Error("unexpected coverage payload");
  return toOffers(data);
}

// Vysledek pro lead: { status, maxMbps, offers[], addressId, resolvedAddress }
// status: optical | other | unavailable | ambiguous | not_found | error | not_configured
async function checkCoverage({ address, addressId }) {
  const base = { status: "error", maxMbps: null, offers: [], addressId: null, resolvedAddress: clean(address) };
  if (!token()) return { ...base, status: "not_configured" };
  try {
    let id = Number.parseInt(clean(addressId), 10);
    let resolved = clean(address);
    if (!Number.isFinite(id) || id <= 0) {
      const hits = await searchAddresses(address, 6);
      if (!hits.length) return { ...base, status: "not_found" };
      const strict = hits.filter((h) => matchesStrictly(address, h));
      if (strict.length !== 1) return { ...base, status: "ambiguous" };
      id = strict[0].id;
      resolved = strict[0].label;
    }
    const result = await coverageById(id);
    return { ...base, ...result, addressId: id, resolvedAddress: resolved };
  } catch (err) {
    console.warn("[coverage] lookup failed:", err instanceof Error ? err.message : "unknown");
    return base;
  }
}

function describeForEmail(c) {
  if (!c) return "";
  const labels = OFFERS.filter((o) => c.offers.includes(o.key)).map((o) => o.label).join(", ");
  switch (c.status) {
    case "optical": return `Optika do ${c.maxMbps} Mb/s – automaticky overeno. Tarify: ${labels}`;
    case "other": return "Optika nenalezena, na adrese je jina technologie – proverit rucne";
    case "unavailable": return "Na adrese nebyla zjistena dostupnost – proverit rucne";
    case "ambiguous": return "Adresa nejednoznacna (vic domu) – proverit rucne";
    case "not_found": return "Adresa nenalezena v databazi site – proverit rucne";
    case "not_configured": return "Automaticke overeni vypnuto (chybi token) – proverit rucne";
    default: return "Automaticke overeni selhalo – proverit rucne";
  }
}

module.exports = { searchAddresses, checkCoverage, describeForEmail, toOffers, matchesStrictly, normalizeHit, OFFERS };
