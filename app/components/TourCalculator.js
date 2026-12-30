"use client";

// Файл: app/components/TourCalculator.js
// Калкулатор за виртуален тур — /tours/calculator (EN) и /bg/tours/calculator (BG).
// Сметката е в app/lib/tourPricing.js (същата формула като в приложението VOTA).
// Цените идват от app/api/tour-prices; запитването отива към app/api/tour-quote,
// където сървърът смята наново и го записва в приложението.

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  DEFAULT_PRICES,
  DEFAULT_SELECTION,
  computeTourQuote,
  itemLabel,
  normalizeSelection,
} from "../lib/tourPricing";

const T = {
  en: {
    back: "← Virtual tours",
    index: "02 — CALCULATOR",
    h1: "What would your tour cost?",
    lead: "Pick what you need and see an estimate straight away. The final price is confirmed after we see the place — it's usually the same or very close.",
    labels: ["Property", "Shoot", "Tour", "AI assistant", "Estimate", "Request"],
    type: "Type of property",
    types: { hotel: "Hotel", villa: "Villa", guesthouse: "Guest house / Airbnb", venue: "Restaurant / shop", hall: "Event hall", rent: "Property for rent", sale: "Property for sale", other: "Other" },
    panos: "360° panoramas",
    panosHint: "About one per room; a large room with two areas counts as two.",
    info: "Info points",
    infoHint: "Text or photo pinned inside the tour: amenities, menu, prices.",
    drone: "Drone shoot",
    droneHint: "One aerial 360° panorama of the property and the area.",
    brand: "Branding",
    brandHint: "Your logo, colours and a contact button in the tour.",
    map: "Floor plan / map with points",
    mapHint: "For properties for sale and multi-floor hotels or complexes.",
    gsv: "Panoramas on Google Maps",
    gsvHint: "Added to your Google Maps profile.",
    gsvNo: "Not available for properties for sale or rent — they have no Google Maps profile.",
    langs: "Extra languages",
    langsHint: "Each language adds a share of the tour price.",
    rush: "Express delivery",
    rushHint: "Ready within 48 hours.",
    ai: { none: "None", chat: "Chat", avatar: "Avatar" },
    aiHint: "Answers guests' questions about rooms, prices and the area, day and night.",
    host: "Hosting",
    hosts: { client: "On my website", hrum: "With HRUM STUDIO" },
    total: "One-off, excl. VAT",
    perMonth: "per month for the AI assistant",
    perYear: "per year for hosting",
    travel: (free) => `Transport is free within ${free} km of Sofia; further away, the whole trip there and back is charged.`,
    place: "Town or village of the property",
    placeHint: "Used only to calculate the transport.",
    placeBusy: "Calculating the distance…",
    placeKm: (km, free, to) => (km > free ? `≈ ${km} km by road — transport is added to the price.` : `≈ ${km} km by road — within ${free} km, transport is free.`) + (to ? ` Found: ${to}. Not the right place? Add the municipality.` : ""),
    placeErr: { not_found: "We couldn't find this place. Try the town or village name.", rate_limited: "Too many requests. Transport will be confirmed in the offer.", other: "The distance couldn't be calculated. Transport will be confirmed in the offer." },
    placeEmpty: "Enter the town to add transport to the estimate.",
    loading: "Loading current prices…",
    reqTitle: "Send this estimate",
    reqText: "We'll reply by email with a confirmed offer. Your selection is sent with the request, so the numbers stay the same.",
    object: "Property name",
    name: "Your name (optional)",
    email: "Email",
    phone: "Phone (optional)",
    message: "Anything else? (optional)",
    send: "Send request",
    sending: "Sending…",
    ok: "Thanks — your request was sent. We'll reply by email.",
    errors: {
      bad_object: "Please enter the property name.",
      bad_email: "Please check your email address.",
      rate_limited: "Too many requests from your connection. Please write to hello@hrumstudio.online.",
    },
    fail: "The request couldn't be sent. Please write to hello@hrumstudio.online.",
    note: "Your details are used only to reply to this request.",
    privacy: "Privacy policy",
    notOffer: "The estimate is not a binding offer; the final price is confirmed in writing.",
    eur: (v) => `€${v.toLocaleString("en-US")}`,
  },
  bg: {
    back: "← Виртуални турове",
    index: "02 — КАЛКУЛАТОР",
    h1: "Колко би струвал вашият тур?",
    lead: "Изберете какво ви трябва и вижте ориентировъчна цена веднага. Окончателната се потвърждава след оглед на място — обикновено е същата или много близка.",
    labels: ["Обект", "Заснемане", "Тур", "AI асистент", "Цена", "Запитване"],
    type: "Вид обект",
    types: { hotel: "Хотел", villa: "Вила", guesthouse: "Къща за гости / Airbnb", venue: "Ресторант / магазин", hall: "Зала за събития", rent: "Имот под наем", sale: "Имот за продажба", other: "Друго" },
    panos: "360° панорами",
    panosHint: "Приблизително по една на стая; голяма стая с две зони се брои за две.",
    info: "Инфо точки",
    infoHint: "Текст или снимка в тура: удобства, меню, цени.",
    drone: "Заснемане с дрон",
    droneHint: "Една 360° панорама от въздуха към обекта и района.",
    brand: "Брандиране",
    brandHint: "Ваше лого, цветове и бутон за контакт в тура.",
    map: "План / карта с точки",
    mapHint: "За имоти за продажба и хотели с няколко етажа или комплекс.",
    gsv: "Панорами в Google Maps",
    gsvHint: "Добавят се в профила ви в Google Maps.",
    gsvNo: "Не е възможно за имоти за продажба или под наем — те нямат профил в Google Maps.",
    langs: "Допълнителни езици",
    langsHint: "Всеки език добавя процент към цената на тура.",
    rush: "Спешна изработка",
    rushHint: "Готово до 48 часа.",
    ai: { none: "Без", chat: "Чат", avatar: "Аватар" },
    aiHint: "Отговаря на въпросите на гостите за стаи, цени и района, денонощно.",
    host: "Хостинг",
    hosts: { client: "На моя сайт", hrum: "При HRUM STUDIO" },
    total: "Еднократно, без ДДС",
    perMonth: "на месец за AI асистента",
    perYear: "на година за хостинг",
    travel: (free) => `Транспортът е безплатен до ${free} км от София; при по-далечни обекти се плаща целият път, отиване и връщане.`,
    place: "Населено място на обекта",
    placeHint: "Ползва се само за да се сметне транспортът.",
    placeBusy: "Смятаме разстоянието…",
    placeKm: (km, free, to) => (km > free ? `≈ ${km} км по пътя — транспортът е добавен в цената.` : `≈ ${km} км по пътя — до ${free} км, транспортът е безплатен.`) + (to ? ` Намерено: ${to}. Ако не е вярното място, добавете общината.` : ""),
    placeErr: { not_found: "Не намираме това място. Опитайте с името на града или селото.", rate_limited: "Твърде много заявки. Транспортът ще бъде уточнен в офертата.", other: "Разстоянието не можа да се изчисли. Транспортът ще бъде уточнен в офертата." },
    placeEmpty: "Въведете населеното място, за да се добави транспортът.",
    loading: "Зареждат се актуалните цени…",
    reqTitle: "Изпратете тази оферта",
    reqText: "Ще ви отговорим по имейл с потвърдена оферта. Изборът ви се изпраща със запитването, така че сумите остават същите.",
    object: "Име на обекта",
    name: "Вашето име (по желание)",
    email: "Имейл",
    phone: "Телефон (по желание)",
    message: "Нещо друго? (по желание)",
    send: "Изпрати запитване",
    sending: "Изпращане…",
    ok: "Благодарим — запитването е изпратено. Ще ви отговорим по имейл.",
    errors: {
      bad_object: "Моля, въведете името на обекта.",
      bad_email: "Моля, проверете имейл адреса си.",
      rate_limited: "Твърде много запитвания от вашата връзка. Моля, пишете на hello@hrumstudio.online.",
    },
    fail: "Запитването не можа да бъде изпратено. Моля, пишете на hello@hrumstudio.online.",
    note: "Данните ви се използват само за отговор на това запитване.",
    privacy: "Политика за поверителност",
    notOffer: "Сумата е ориентировъчна и не е обвързваща оферта; окончателната цена се потвърждава писмено.",
    eur: (v) => `${v.toLocaleString("bg-BG")} €`,
  },
};

function Toggle({ id, label, hint, checked, onChange, disabled }) {
  return (
    <label className={"tc-check" + (disabled ? " is-disabled" : "")} htmlFor={id}>
      <input id={id} type="checkbox" checked={checked} disabled={disabled} onChange={(e) => onChange(e.target.checked)} />
      <span>
        <span className="tc-check-label">{label}</span>
        {hint && <span className="tc-hint">{hint}</span>}
      </span>
    </label>
  );
}

function Count({ id, label, hint, value, min, max, onChange }) {
  return (
    <div className="tc-count">
      <label htmlFor={id}>
        <span className="tc-check-label">{label}</span>
        {hint && <span className="tc-hint">{hint}</span>}
      </label>
      <div className="tc-stepper">
        <button type="button" aria-label="−" onClick={() => onChange(Math.max(min, value - 1))}>−</button>
        <input
          id={id}
          className="cm-input"
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(e.target.value === "" ? min : Number(e.target.value))}
        />
        <button type="button" aria-label="+" onClick={() => onChange(Math.min(max, value + 1))}>+</button>
      </div>
    </div>
  );
}

function Choice({ name, options, value, onChange, legend }) {
  return (
    <fieldset className="tc-choice">
      {legend && <legend className="cm-label">{legend}</legend>}
      <div className="tc-choice-row">
        {Object.entries(options).map(([k, l]) => (
          <label key={k} className={value === k ? "is-on" : ""}>
            <input type="radio" name={name} value={k} checked={value === k} onChange={() => onChange(k)} />
            {l}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function TourCalculator({ lang = "en" }) {
  const t = T[lang] || T.en;
  const [prices, setPrices] = useState(null);
  const [sel, setSel] = useState(DEFAULT_SELECTION);
  const [form, setForm] = useState({ object: "", name: "", email: "", phone: "", message: "", website: "" });
  const [state, setState] = useState({ status: "idle", error: "" });
  const opened = useRef(0);
  const [place, setPlace] = useState("");
  const [placeState, setPlaceState] = useState({ status: "idle", km: 0, error: "" });
  const placeSeq = useRef(0);
  const placeDone = useRef("");
  const base = lang === "bg" ? "/bg/tours" : "/tours";

  useEffect(() => {
    opened.current = Date.now();
    let alive = true;
    fetch("/api/tour-prices")
      .then((r) => r.json())
      .then((d) => alive && setPrices(d.prices || DEFAULT_PRICES))
      .catch(() => alive && setPrices(DEFAULT_PRICES));
    return () => { alive = false; };
  }, []);

  const q = useMemo(() => computeTourQuote(sel, prices || DEFAULT_PRICES), [sel, prices]);
  const s = q.selection;
  const set = (k) => (v) => setSel((old) => normalizeSelection({ ...old, [k]: v }));
  const field = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const noGsv = s.type === "sale" || s.type === "rent";
  const freeKm = (prices || DEFAULT_PRICES).freeR ?? 50;

  // Населено място → км по пътя (сървърът ги смята; при изпращане ги смята наново)
  async function lookupPlace(value) {
    const v = value.trim();
    if (v === placeDone.current) return;
    placeDone.current = v;
    const seq = ++placeSeq.current;
    if (v.length < 2) {
      setSel((old) => normalizeSelection({ ...old, place: "", km: 0 }));
      setPlaceState({ status: "idle", km: 0, error: "" });
      return;
    }
    setPlaceState({ status: "busy", km: 0, error: "" });
    try {
      const r = await fetch("/api/tour-distance", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ place: v }),
      });
      const d = await r.json().catch(() => ({}));
      if (seq !== placeSeq.current) return;
      if (r.ok && typeof d.km === "number") {
        setSel((old) => normalizeSelection({ ...old, place: v, km: d.km }));
        setPlaceState({ status: "ok", km: d.km, to: d.to || "", error: "" });
      } else {
        setSel((old) => normalizeSelection({ ...old, place: v, km: 0 }));
        setPlaceState({ status: "error", km: 0, error: d.error || "other" });
      }
    } catch {
      if (seq !== placeSeq.current) return;
      setSel((old) => normalizeSelection({ ...old, place: v, km: 0 }));
      setPlaceState({ status: "error", km: 0, error: "other" });
    }
  }
  // Смята 1 секунда след като човек спре да пише
  useEffect(() => {
    const id = setTimeout(() => lookupPlace(place), 1000);
    return () => clearTimeout(id);
  }, [place]);
  const placeMsg =
    placeState.status === "busy" ? t.placeBusy
    : placeState.status === "ok" ? t.placeKm(placeState.km, freeKm, placeState.to)
    : placeState.status === "error" ? (t.placeErr[placeState.error] || t.placeErr.other)
    : t.placeHint;

  async function submit(e) {
    e.preventDefault();
    setState({ status: "sending", error: "" });
    try {
      const r = await fetch("/api/tour-quote", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...form, selection: s, lang, t: Date.now() - opened.current }),
      });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.ok) setState({ status: "done", error: "" });
      else setState({ status: "error", error: t.errors[d.error] || t.fail });
    } catch {
      setState({ status: "error", error: t.fail });
    }
  }

  return (
    <main className="product-page tc" lang={lang === "bg" ? "bg" : undefined}>
      <div className="wrap">
        <div className="product-topbar">
          <Link href={base} className="back-link">{t.back}</Link>
          <nav className="lang-switch" aria-label={lang === "bg" ? "Език" : "Language"}>
            {lang === "en" ? <span aria-current="page">EN</span> : <a href="/tours/calculator" hrefLang="en" lang="en">EN</a>}
            <span className="lang-switch-sep" aria-hidden="true">|</span>
            {lang === "bg" ? <span aria-current="page">BG</span> : <a href="/bg/tours/calculator" hrefLang="bg" lang="bg">BG</a>}
          </nav>
        </div>

        <header className="product-hero">
          <span className="case-index">{t.index}</span>
          <h1>{t.h1}</h1>
          <p className="product-lede">{t.lead}</p>
        </header>

        <section className="product-section">
          <div className="product-section-label"><span className="mono">01 {t.labels[0]}</span></div>
          <div className="tc-block">
            <Choice name="type" legend={t.type} options={t.types} value={s.type} onChange={set("type")} />
            <div className="cm-field tc-place">
              <label className="cm-label" htmlFor="tc-place">{t.place}</label>
              <input
                id="tc-place"
                className="cm-input"
                maxLength={80}
                autoComplete="address-level2"
                value={place}
                onChange={(e) => setPlace(e.target.value)}
                onBlur={(e) => lookupPlace(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); lookupPlace(e.currentTarget.value); } }}
                aria-describedby="tc-place-hint"
              />
              <span id="tc-place-hint" className={"tc-hint" + (placeState.status === "error" ? " tc-hint-warn" : "")} aria-live="polite">{placeMsg}</span>
            </div>
          </div>
        </section>

        <section className="product-section">
          <div className="product-section-label"><span className="mono">02 {t.labels[1]}</span></div>
          <div className="tc-block">
            <Count id="tc-panos" label={t.panos} hint={t.panosHint} value={s.panos} min={1} max={200} onChange={set("panos")} />
            <Toggle id="tc-drone" label={t.drone} hint={t.droneHint} checked={s.drone} onChange={set("drone")} />
          </div>
        </section>

        <section className="product-section">
          <div className="product-section-label"><span className="mono">03 {t.labels[2]}</span></div>
          <div className="tc-block">
            <Count id="tc-info" label={t.info} hint={t.infoHint} value={s.info} min={0} max={100} onChange={set("info")} />
            <Toggle id="tc-brand" label={t.brand} hint={t.brandHint} checked={s.brand} onChange={set("brand")} />
            <Toggle id="tc-map" label={t.map} hint={t.mapHint} checked={s.map} onChange={set("map")} />
            <Toggle id="tc-gsv" label={t.gsv} hint={noGsv ? t.gsvNo : t.gsvHint} checked={s.gsv} disabled={noGsv} onChange={set("gsv")} />
            <Count id="tc-langs" label={t.langs} hint={t.langsHint} value={s.langs} min={0} max={5} onChange={set("langs")} />
            <Toggle id="tc-rush" label={t.rush} hint={t.rushHint} checked={s.rush} onChange={set("rush")} />
            <Choice name="host" legend={t.host} options={t.hosts} value={s.host} onChange={set("host")} />
          </div>
        </section>

        <section className="product-section">
          <div className="product-section-label"><span className="mono">04 {t.labels[3]}</span></div>
          <div className="tc-block">
            <Choice name="ai" options={t.ai} value={s.ai} onChange={set("ai")} />
            <p className="tc-hint">{t.aiHint}</p>
          </div>
        </section>

        <section className="product-section" aria-live="polite">
          <div className="product-section-label"><span className="mono">05 {t.labels[4]}</span></div>
          <div className="tc-block">
            {!prices && <p className="tc-hint">{t.loading}</p>}
            <table className="tc-lines">
              <tbody>
                {q.items.map((it, i) => (
                  <tr key={i}><td>{itemLabel(lang, it)}</td><td>{t.eur(Math.round(it.value))}</td></tr>
                ))}
              </tbody>
            </table>
            <div className="tc-total">
              <span className="tc-total-sum">{t.eur(q.total)}</span>
              <span className="cm-label">{t.total}</span>
            </div>
            {q.monthly > 0 && <p className="tc-extra">+ {t.eur(q.monthly)} {t.perMonth}</p>}
            {q.yearly > 0 && <p className="tc-extra">+ {t.eur(q.yearly)} {t.perYear}</p>}
            <p className="tc-hint">{s.place && placeState.status === "ok" ? t.travel(freeKm) : t.placeEmpty}</p>
            <p className="tc-hint">{t.notOffer}</p>
          </div>
        </section>

        <section className="product-section">
          <div className="product-section-label"><span className="mono">06 {t.labels[5]}</span></div>
          <div className="tc-block">
            <h2>{t.reqTitle}</h2>
            <p>{t.reqText}</p>
            {state.status === "done" ? (
              <p className="cm-status cm-status-ok" role="status">{t.ok}</p>
            ) : (
              <form className="tc-form" onSubmit={submit} noValidate>
                <div className="cm-field">
                  <label className="cm-label" htmlFor="tc-object">{t.object}</label>
                  <input id="tc-object" className="cm-input" required maxLength={120} value={form.object} onChange={field("object")} />
                </div>
                <div className="cm-field">
                  <label className="cm-label" htmlFor="tc-name">{t.name}</label>
                  <input id="tc-name" className="cm-input" maxLength={100} autoComplete="name" value={form.name} onChange={field("name")} />
                </div>
                <div className="cm-field">
                  <label className="cm-label" htmlFor="tc-email">{t.email}</label>
                  <input id="tc-email" className="cm-input" type="email" required maxLength={200} autoComplete="email" value={form.email} onChange={field("email")} />
                </div>
                <div className="cm-field">
                  <label className="cm-label" htmlFor="tc-phone">{t.phone}</label>
                  <input id="tc-phone" className="cm-input" type="tel" maxLength={40} autoComplete="tel" value={form.phone} onChange={field("phone")} />
                </div>
                <div className="cm-field tc-wide">
                  <label className="cm-label" htmlFor="tc-message">{t.message}</label>
                  <textarea id="tc-message" className="cm-input cm-textarea" rows={4} maxLength={1000} value={form.message} onChange={field("message")} />
                </div>
                <div className="cm-hp" aria-hidden="true">
                  <label htmlFor="tc-website">Website</label>
                  <input id="tc-website" tabIndex={-1} autoComplete="off" value={form.website} onChange={field("website")} />
                </div>
                {state.status === "error" && <p className="cm-status cm-status-error tc-wide" role="alert">{state.error}</p>}
                <div className="tc-wide tc-send">
                  <button className="btn btn-primary" disabled={state.status === "sending"}>
                    {state.status === "sending" ? t.sending : `${t.send} · ${t.eur(q.total)}`}
                  </button>
                  <span className="tc-hint">
                    {t.note}{" "}
                    <a href={lang === "bg" ? "/bg/privacy" : "/privacy"} target="_blank" rel="noopener">{t.privacy}</a>
                  </span>
                </div>
              </form>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
