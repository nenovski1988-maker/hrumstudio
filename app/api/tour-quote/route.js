// Файл: app/api/tour-quote/route.js
// POST /api/tour-quote — запитване от калкулатора на /tours/calculator.
// Сървърът смята цената наново с текущите цени (за да няма разминаване с видяното),
// записва запитването като контакт в приложението VOTA (app/lib/leads.js)
// и праща в Telegram само кратко известие без лични данни.

import { computeTourQuote, itemLabel, OBJECT_TYPES } from "../../lib/tourPricing";
import { getTourPrices, getTourOrigin } from "../../lib/toursStore";
import { roadKm } from "../../lib/distance";
import { saveLead, todaySofia } from "../../lib/leads";
import { sendTelegram, APP_URL } from "../../lib/telegram";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_FILL_MS = 4000; // по-бързо попълване = бот

// Лимит по IP: до 5 запитвания на час (в паметта на една инстанция)
const PER_HOUR = 5;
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

const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const today = todaySofia;

export async function POST(req) {
  const ip = (req.headers.get("x-forwarded-for") || "x").split(",")[0].trim();

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  // Спам: попълнен honeypot или твърде бързо попълване — отговаряме „ok“, но не записваме
  const elapsed = Number(body?.t);
  if (str(body?.website, 200) || !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) {
    console.warn("Tour quote: dropped as spam", { ip, elapsed });
    return Response.json({ ok: true });
  }

  const lang = body?.lang === "bg" ? "bg" : "en";
  const object = str(body?.object, 120);
  const name = str(body?.name, 100);
  const email = str(body?.email, 200);
  const phone = str(body?.phone, 40);
  const message = str(body?.message, 1000);

  if (!object) return Response.json({ ok: false, error: "bad_object" }, { status: 400 });
  if (!email || !EMAIL_RE.test(email)) return Response.json({ ok: false, error: "bad_email" }, { status: 400 });

  if (limited(ip)) return Response.json({ ok: false, error: "rate_limited" }, { status: 429 });

  // Километрите — наново на сървъра по населеното място (не вярваме на числото от браузъра)
  const raw = body?.selection && typeof body.selection === "object" ? { ...body.selection } : {};
  const place = str(raw.place, 80);
  let kmOk = false;
  raw.km = 0;
  if (place) {
    try { raw.km = (await roadKm(place, await getTourOrigin())).km; kmOk = true; }
    catch (e) { console.error("Tour quote: distance failed", e?.code || "error"); }
  }

  // Сметката — винаги наново, с текущите цени
  const { prices } = await getTourPrices();
  const q = computeTourQuote(raw, prices);
  const s = q.selection;
  const eur = (v) => `${Math.round(v)} €`;

  const lines = q.items.map((it) => `• ${itemLabel("bg", it)}: ${eur(it.value)}`);
  const extras = [
    s.ai !== "none" ? `AI асистент: ${q.monthly} € на месец` : "",
    s.host === "hrum" ? `Хостинг при HRUM STUDIO: ${q.yearly} € на година` : "Хостинг: на сайта на клиента",
    !place ? "Транспорт: клиентът не е посочил населено място — уточни"
      : kmOk ? `Населено място: ${place} (${s.km} км в едната посока)`
      : `Населено място: ${place} — км не бяха изчислени, транспортът не е включен`,
  ].filter(Boolean);

  const notes = [
    `Запитване от калкулатора на сайта (${lang.toUpperCase()}), ${today()}`,
    name ? `Лице за контакт: ${name}` : "",
    "",
    ...lines,
    `Общо: ${eur(q.total)} без ДДС`,
    ...extras,
    message ? `\nСъобщение от клиента:\n${message}` : "",
  ].filter((x) => x !== "").join("\n");

  const saved = await saveLead({
    name: object,
    type: OBJECT_TYPES[s.type],
    email,
    contact: [phone, name].filter(Boolean).join(" · "),
    address: place,
    next: "Отговори на запитването от сайта",
    value: q.total,
    notes,
    source: "site-calculator",
    quote: { ...q, lang, at: new Date().toISOString() },
  });
  // Ако не е записано, казваме на посетителя да пише по имейл
  if (!saved) return Response.json({ ok: false, error: "send_failed" }, { status: 502 });

  // Известие без лични данни: само вид обект и сума
  await sendTelegram(
    [
      `Ново запитване от калкулатора за турове: ${OBJECT_TYPES[s.type]}, ${eur(q.total)} без ДДС` +
        (q.monthly ? ` + ${q.monthly} €/мес.` : ""),
      `Виж във VOTA: ${APP_URL}`,
    ].join("\n"),
    "Tour quote"
  );

  return Response.json({ ok: true, total: q.total, monthly: q.monthly, yearly: q.yearly });
}
