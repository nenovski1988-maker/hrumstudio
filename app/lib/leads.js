// Файл: app/lib/leads.js
// Общ запис на запитвания от сайта (контактна форма, калкулатор, чат Ask HRUM)
// като нови контакти в приложението VOTA (Supabase, ЕС).
// Telegram получава само кратко известие без лични данни — app/lib/telegram.js.

import { saveTourLead } from "./toursStore";

export const todaySofia = () =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Sofia" }).format(new Date());

const newId = () => "web" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

// fields: name, type, email, contact, address, notes, next, value, source, quote
// Връща true, ако контактът е записан.
export async function saveLead(fields) {
  const now = Date.now();
  const day = todaySofia();
  return saveTourLead(newId(), {
    name: fields.name || fields.email || "Запитване от сайта",
    type: fields.type || "Друго",
    lead: "Миро",
    email: fields.email || "",
    contact: fields.contact || "",
    address: fields.address || "",
    status: "Активен",
    reply: "Да",
    channel: "Друго",
    sent: day,
    next: fields.next || "Отговори на запитването от сайта",
    due: day,
    value: fields.value || 0,
    notes: fields.notes || "",
    source: fields.source || "site",
    ...(fields.quote ? { quote: fields.quote } : {}),
    created: now,
    updated: now,
  });
}
