// Файл: app/api/tour-distance/route.js
// POST /api/tour-distance {place} — км по пътя до населеното място на обекта (за калкулатора).
// Ключът за картите е само тук (ORS_API_KEY). Лимит: до 30 заявки на час от един адрес,
// за да не се изчерпва безплатният дневен лимит на услугата. В логовете не се пише мястото.
import { roadKm } from "../../lib/distance";
import { getTourOrigin } from "../../lib/toursStore";

export const dynamic = "force-dynamic";

const PER_HOUR = 30;
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => now - t < 3_600_000);
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < 3_600_000)) hits.delete(k);
  }
  return arr.length > PER_HOUR;
}

export async function POST(req) {
  const ip = (req.headers.get("x-forwarded-for") || "x").split(",")[0].trim();
  let body;
  try { body = await req.json(); } catch { return Response.json({ error: "bad_json" }, { status: 400 }); }
  const place = typeof body?.place === "string" ? body.place.trim().slice(0, 80) : "";
  if (place.length < 2) return Response.json({ error: "no_place" }, { status: 400 });
  if (limited(ip)) return Response.json({ error: "rate_limited" }, { status: 429 });
  try {
    const r = await roadKm(place, await getTourOrigin());
    return Response.json(r);
  } catch (e) {
    const code = e?.code || "upstream";
    if (code !== "not_found") console.error("Tour distance: failed", code);
    return Response.json({ error: code }, { status: code === "not_found" ? 404 : 502 });
  }
}
