// Файл: app/lib/distance.js
// Разстояние по пътя (с кола, в едната посока) от началната точка до населеното място на обекта.
// Услуга: openrouteservice на HeiGIT (api.heigit.org), ключ ORS_API_KEY във Vercel — само на сървъра.
// Началната точка се чете от приложението VOTA (настройка „Тръгване от“), по подразбиране „София, център“.
// Същата логика като app/api/distance в приложението, за да излизат едни и същи км.

const API = "https://api.heigit.org";
const DEFAULT_ORIGIN = "София, център";
const SOFIA_CENTER = { lon: 23.3219, lat: 42.6966, label: "София, център" };

// „с. Равно поле“ → „Равно поле“ (представките объркват търсенето)
const cleanPlace = (t) => String(t || "").trim().replace(/^(с|село|гр|град|к\.\s*к|кв|ж\.\s*к)\.?\s+/i, "").trim();

async function pelias(params, key) {
  const res = await fetch(`${API}/pelias/v1/search?${new URLSearchParams(params)}`, {
    headers: { Authorization: key, Accept: "application/json" },
    signal: AbortSignal.timeout(8000),
    cache: "no-store",
  });
  if (res.status === 429) throw Object.assign(new Error("limit"), { code: "limit" });
  const out = await res.json().catch(() => ({}));
  return res.ok ? out?.features || [] : [];
}

// Първо търси населени места (град, село), после всичко останало.
// near: при еднакви имена предпочита по-близкото до началната точка.
async function geocode(text, key, near) {
  const t = cleanPlace(text);
  if (!t || t === DEFAULT_ORIGIN || /^софия,?\s*(център)?$/i.test(t)) return SOFIA_CENTER;
  const base = { text: t, "boundary.country": "BG", size: "1", lang: "bg" };
  if (near) Object.assign(base, { "focus.point.lat": String(near.lat), "focus.point.lon": String(near.lon) });
  let f = (await pelias({ ...base, layers: "locality,localadmin,borough,neighbourhood" }, key))[0];
  if (!f) f = (await pelias(base, key))[0];
  if (!f) return null;
  const [lon, lat] = f.geometry.coordinates;
  return { lon, lat, label: f.properties?.label || t };
}

// Връща { km, to } или хвърля грешка с code: no_key | not_found | no_route | limit | upstream
export async function roadKm(place, origin = DEFAULT_ORIGIN) {
  const key = process.env.ORS_API_KEY;
  if (!key) throw Object.assign(new Error("no key"), { code: "no_key" });
  const from = await geocode(origin || DEFAULT_ORIGIN, key);
  if (!from) throw Object.assign(new Error("origin"), { code: "upstream" });
  const to = await geocode(place, key, from);
  if (!to) throw Object.assign(new Error("not found"), { code: "not_found" });
  const res = await fetch(`${API}/openrouteservice/v2/directions/driving-car/json`, {
    method: "POST",
    headers: { Authorization: key, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      coordinates: [[from.lon, from.lat], [to.lon, to.lat]],
      radiuses: [5000, 5000],
      instructions: false,
      geometry: false,
    }),
    signal: AbortSignal.timeout(10000),
    cache: "no-store",
  });
  if (res.status === 429) throw Object.assign(new Error("limit"), { code: "limit" });
  const out = await res.json().catch(() => ({}));
  const meters = out?.routes?.[0]?.summary?.distance;
  if (!res.ok || typeof meters !== "number") throw Object.assign(new Error("route"), { code: "no_route" });
  return { km: Math.round(meters / 1000), to: to.label };
}
