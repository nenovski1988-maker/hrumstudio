// Файл: app/lib/toursStore.js
// Връзка към базата на приложението VOTA (Supabase) — само от сървъра.
// Чете цените за калкулатора и записва запитванията като нови контакти.
// Ключовете се четат от Vercel: TOURS_SUPABASE_URL, TOURS_SUPABASE_SECRET_KEY, TOURS_OWNER_ID.
// Секретният ключ никога не стига до браузъра.

import { DEFAULT_PRICES, mergePrices } from "./tourPricing";

function cfg() {
  const url = (process.env.TOURS_SUPABASE_URL || "").replace(/\/+$/, "");
  const key = process.env.TOURS_SUPABASE_SECRET_KEY || "";
  const owner = process.env.TOURS_OWNER_ID || "";
  return url && key && owner ? { url, key, owner } : null;
}

const headers = (key) => ({ apikey: key, "content-type": "application/json" });

// Цените от приложението (кешират се за 5 минути). При проблем — цените по подразбиране.
export async function getTourPrices() {
  const c = cfg();
  if (!c) return { prices: { ...DEFAULT_PRICES }, live: false };
  try {
    const q = `owner=eq.${encodeURIComponent(c.owner)}&col=eq.settings&id=eq.prices&select=data`;
    const r = await fetch(`${c.url}/rest/v1/docs?${q}`, {
      headers: headers(c.key),
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(6000),
    });
    if (!r.ok) throw new Error(`HTTP ${r.status}: ${await r.text()}`);
    const rows = await r.json();
    return { prices: mergePrices(rows?.[0]?.data), live: rows.length > 0 };
  } catch (e) {
    console.error("Tours: could not read prices", e);
    return { prices: { ...DEFAULT_PRICES }, live: false };
  }
}

// Началната точка за транспорта (VOTA → Калкулатор → „Тръгване от“). Кешира се за 5 минути.
export async function getTourOrigin() {
  const c = cfg();
  if (!c) return "София, център";
  try {
    const q = `owner=eq.${encodeURIComponent(c.owner)}&col=eq.settings&id=eq.route&select=data`;
    const r = await fetch(`${c.url}/rest/v1/docs?${q}`, {
      headers: headers(c.key),
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(6000),
    });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const rows = await r.json();
    const o = rows?.[0]?.data?.origin;
    return typeof o === "string" && o.trim() ? o.trim().slice(0, 200) : "София, център";
  } catch (e) {
    console.error("Tours: could not read origin", e?.message);
    return "София, център";
  }
}

// Записва нов контакт в приложението. Връща true при успех.
// При грешка в логовете НЕ се пишат личните данни.
export async function saveTourLead(id, data) {
  const c = cfg();
  if (!c) {
    console.warn("Tours: Supabase keys missing, lead not saved");
    return false;
  }
  try {
    const r = await fetch(`${c.url}/rest/v1/docs`, {
      method: "POST",
      headers: { ...headers(c.key), prefer: "return=minimal" },
      body: JSON.stringify({ owner: c.owner, col: "contacts", id, data }),
      signal: AbortSignal.timeout(8000),
    });
    if (r.ok) return true;
    console.error("Tours: could not save lead", r.status, (await r.text()).slice(0, 300));
  } catch (e) {
    console.error("Tours: save request failed", e?.name || "error");
  }
  return false;
}
