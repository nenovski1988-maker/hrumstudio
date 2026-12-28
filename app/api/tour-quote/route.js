// Файл: app/api/tour-quote/route.js
// POST /api/tour-quote — запитване от калкулатора на /tours/calculator.
// Сървърът смята цената наново с текущите цени (за да няма разминаване с видяното),
// записва запитването като контакт в приложението „HRUM турове“ и праща известие в Telegram.

import { computeTourQuote, itemLabel, OBJECT_TYPES } from "../../lib/tourPricing";
import { getTourPrices, saveTourLead } from "../../lib/toursStore";
import { sendTelegram } from "../../lib/telegram";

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
const today = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Sofia" }).format(new Date());
const newId = () => "web" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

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

  // Сметката — винаги наново, с текущите цени
  const { prices } = await getTourPrices();
  const q = computeTourQuote(body?.selection, prices);
  const s = q.selection;
  const eur = (v) => `${Math.round(v)} €`;

  const lines = q.items.map((it) => `• ${itemLabel("bg", it)}: ${eur(it.value)}`);
  const extras = [
    s.ai !== "none" ? `AI асистент: ${q.monthly} € на месец` : "",
    s.host === "hrum" ? `Хостинг при HRUM STUDIO: ${q.yearly} € на година` : "Хостинг: на сайта на клиента",
    "Транспорт: не е включен (уточнява се)",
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

  const now = Date.now();
  const saved = await saveTourLead(newId(), {
    name: object,
    type: OBJECT_TYPES[s.type],
    lead: "Миро",
    email,
    contact: [phone, name].filter(Boolean).join(" · "),
    status: "Активен",
    reply: "Да",
    channel: "Друго",
    sent: today(),
    next: "Отговори на запитването от сайта",
    due: today(),
    value: q.total,
    notes,
    source: "site",
    quote: { ...q, lang, at: new Date(now).toISOString() },
    created: now,
    updated: now,
  });

  const tg = await sendTelegram(
    [
      "Ново запитване от калкулатора за турове (hrumstudio.online)",
      `Обект: ${object} (${OBJECT_TYPES[s.type]})`,
      `Контакт: ${name || "-"} · ${email}${phone ? " · " + phone : ""}`,
      "",
      ...lines,
      `Общо: ${eur(q.total)} без ДДС`,
      ...extras,
      message ? `\nСъобщение:\n${message}` : "",
      saved ? "\nЗаписано в HRUM турове." : "\n⚠ НЕ е записано в HRUM турове — добави го ръчно.",
    ].join("\n"),
    "Tour quote"
  );

  if (!saved && !tg) return Response.json({ ok: false, error: "send_failed" }, { status: 502 });
  return Response.json({ ok: true, total: q.total, monthly: q.monthly, yearly: q.yearly });
}
