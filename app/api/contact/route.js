// Файл: app/api/contact/route.js
// API за формата за контакт (app/components/ContactModal.js).
// Записва съобщението като контакт в „HRUM турове“ (app/lib/leads.js) и праща
// в Telegram само кратко известие без лични данни (app/lib/telegram.js).

import { sendTelegram, APP_URL } from '../../lib/telegram';
import { saveLead } from '../../lib/leads';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MIN_FILL_MS = 3000; // по-бързо попълване = бот

// Лимит по IP: до 5 изпращания на час (в паметта на една инстанция)
const PER_HOUR = 5;
const hits = new Map(); // ip -> [времена в ms] за последния час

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

// Позволени източници (ContactModal source → текст в приложението и известието)
const SOURCES = {
  homepage: 'началната страница',
  'inbox-radar': 'страницата Inbox Radar',
  tours: 'страницата за турове',
};

const str = (v) => (typeof v === 'string' ? v.trim() : '');

// ---------------------------------------------------------------------------
// POST /api/contact
// body: { name, email, message, website (honeypot), t (ms от отварянето на формата) }
// Отговор: { ok: true } или { ok: false, error }
// ---------------------------------------------------------------------------
export async function POST(req) {
  const ip = (req.headers.get('x-forwarded-for') || 'x').split(',')[0].trim();

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: 'bad_json' }, { status: 400 });
  }

  // Защита от спам: попълнен honeypot или твърде бързо изпращане.
  // Отговаряме „ok“, за да не подсказваме на бота, но не изпращаме нищо.
  const elapsed = Number(body?.t);
  if (str(body?.website) || !Number.isFinite(elapsed) || elapsed < MIN_FILL_MS) {
    console.warn('Contact: dropped as spam', { ip, honeypot: !!str(body?.website), elapsed });
    return Response.json({ ok: true });
  }

  const name = str(body?.name);
  const email = str(body?.email);
  const message = str(body?.message);

  if (!email || email.length > 200 || !EMAIL_RE.test(email)) {
    return Response.json({ ok: false, error: 'bad_email' }, { status: 400 });
  }
  if (message.length < 10 || message.length > 2000) {
    return Response.json({ ok: false, error: 'bad_message' }, { status: 400 });
  }
  if (name.length > 100) {
    return Response.json({ ok: false, error: 'bad_name' }, { status: 400 });
  }

  const source = Object.hasOwn(SOURCES, body?.source) ? SOURCES[body.source] : 'сайта';

  // Към лимита се броят само реалните изпращания
  if (limited(ip)) return Response.json({ ok: false, error: 'rate_limited' }, { status: 429 });

  const saved = await saveLead({
    name: name || email,
    email,
    notes: `Съобщение от контактната форма (${source}):\n\n${message}`,
    next: 'Отговори на съобщението от сайта',
    source: 'site-contact',
  });
  // Ако не е записано, казваме на посетителя да пише по имейл (формата показва адреса)
  if (!saved) return Response.json({ ok: false, error: 'send_failed' }, { status: 502 });

  // Известие без лични данни
  await sendTelegram(`Ново съобщение от контактната форма (${source}).\nВиж в HRUM турове: ${APP_URL}`, 'Contact');

  return Response.json({ ok: true });
}
