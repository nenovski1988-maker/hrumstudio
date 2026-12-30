// Файл: app/lib/tourPricing.js
// Сметката на калкулатора за виртуални турове — същата формула като в приложението
// VOTA (app.hrumstudio.online), но само с това, което клиентът избира:
// с транспорт (по населеното място), без нощувки, отстъпка и данъци. Ретушът е винаги включен.
// Ползва се и от страницата (за показване), и от сървъра (за запис на запитването),
// за да няма разминаване между видяното и записаното.

// Цени по подразбиране — ползват се, ако приложението още не е върнало своите.
export const DEFAULT_PRICES = {
  start: 40,    // изграждане на тура
  p1: 14,       // панорама 1–10
  p2: 11,       // панорама 11–30
  p3: 9,        // панорама над 30
  ret: 3,       // ретуш на панорама
  info: 5,      // инфо точка
  droneF: 120,  // дрон — една 360° панорама от въздуха, фиксирана цена
  brand: 30,    // брандиране
  map: 40,      // план / карта
  gsv: 30,      // панорами в Google Maps
  lang: 10,     // % от тура за всеки допълнителен език
  chatS: 250,   // AI чат — изработка
  chatM: 30,    // AI чат — месечно
  avS: 700,     // AI аватар — изработка
  avM: 60,      // AI аватар — месечно
  rush: 25,     // % от тура за спешна изработка
  host: 60,     // хостинг при HRUM STUDIO, на година
  min: 120,     // минимална поръчка
  freeR: 50,    // радиус за безплатен транспорт, км от началната точка
};

// Разходите за колата — само на сървъра. Към страницата отива само готовата цена на км (kmRate).
const CAR_DEFAULTS = { carL: 6.3, carFuel: 1.45, carMonth: 60, carKmM: 500, carWearMin: 0.15 };

// Цена на км = гориво (л/100 км × €/л) + амортизация (€ на месец ÷ км на месец, но не под минимума).
// Същата формула като kmRate() в приложението.
export function kmRateFrom(raw = {}) {
  const c = { ...CAR_DEFAULTS };
  for (const k of Object.keys(CAR_DEFAULTS)) {
    const n = Number(raw?.[k]);
    if (Number.isFinite(n) && n >= 0) c[k] = n;
  }
  const wear = c.carKmM > 0 ? c.carMonth / c.carKmM : 0;
  return (c.carL / 100) * c.carFuel + Math.max(wear, c.carWearMin);
}

DEFAULT_PRICES.kmRate = kmRateFrom(CAR_DEFAULTS);

export const PUBLIC_PRICE_KEYS = Object.keys(DEFAULT_PRICES);

// Видове обекти. Ключът отива в запитването, етикетът — в приложението.
export const OBJECT_TYPES = {
  hotel: "Хотел",
  villa: "Вила",
  guesthouse: "Airbnb / къща за гости",
  venue: "Ресторант / магазин",
  hall: "Зала за събития",
  rent: "Имот под наем",
  sale: "Имот за продажба",
  other: "Друго",
};

// Начални стойности на формата
export const DEFAULT_SELECTION = {
  type: "hotel",
  panos: 15,
  info: 5,
  drone: false,
  brand: true,
  map: false,
  gsv: true,
  langs: 0,
  ai: "none",
  rush: false,
  host: "client",
  place: "",    // населено място на обекта (за транспорта)
  km: 0,        // км в едната посока — смята ги сървърът по населеното място
};

const int = (v, min, max) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.min(Math.max(n, min), max) : min;
};

// Чисти избора (от формата или от заявка към сървъра) до позволени стойности.
export function normalizeSelection(raw = {}) {
  const s = { ...DEFAULT_SELECTION, ...(raw && typeof raw === "object" ? raw : {}) };
  const type = Object.hasOwn(OBJECT_TYPES, s.type) ? s.type : "other";
  const drone = s.drone === true;
  return {
    type,
    panos: int(s.panos, 1, 200),
    info: int(s.info, 0, 100),
    drone,
    brand: s.brand === true,
    map: s.map === true,
    // Апартаментите под наем/за продажба нямат профил в Google Maps
    gsv: s.gsv === true && type !== "sale" && type !== "rent",
    langs: int(s.langs, 0, 5),
    ai: ["none", "chat", "avatar"].includes(s.ai) ? s.ai : "none",
    rush: s.rush === true,
    host: s.host === "hrum" ? "hrum" : "client",
    place: typeof s.place === "string" ? s.place.trim().slice(0, 80) : "",
    km: int(s.km, 0, 1500),
  };
}

// Сливане на цените от приложението с тези по подразбиране (само публичните ключове).
export function mergePrices(raw) {
  const p = { ...DEFAULT_PRICES };
  if (raw && typeof raw === "object") {
    for (const k of PUBLIC_PRICE_KEYS) {
      if (k === "kmRate") continue;
      const n = Number(raw[k]);
      if (Number.isFinite(n) && n >= 0) p[k] = n;
    }
    // От страницата идва готова цена на км; от приложението — разходите за колата
    const r = Number(raw.kmRate);
    p.kmRate = Number.isFinite(r) && r >= 0 ? r : kmRateFrom(raw);
  }
  return p;
}

function panoCost(n, P) {
  const a = Math.min(n, 10);
  const b = Math.min(Math.max(n - 10, 0), 20);
  const c = Math.max(n - 30, 0);
  return a * P.p1 + b * P.p2 + c * P.p3;
}

// Сметката. Връща позиции {key, n, value}, обща сума (без ДДС), месечна и годишна такса.
// Същата формула като compute() в приложението с ретуш = да, нощувки = 0, отстъпка = 0.
export function computeTourQuote(selection, prices) {
  const s = normalizeSelection(selection);
  const P = mergePrices(prices);
  const items = [];

  items.push({ key: s.gsv ? "buildGsv" : "build", value: P.start + (s.gsv ? P.gsv : 0) });
  items.push({ key: "panos", n: s.panos, value: panoCost(s.panos, P) + s.panos * P.ret });
  if (s.info) items.push({ key: "info", n: s.info, value: s.info * P.info });
  if (s.brand) items.push({ key: "brand", value: P.brand });
  if (s.map) items.push({ key: "map", value: P.map });

  const build = items.reduce((t, x) => t + x.value, 0);
  if (s.langs) items.push({ key: "langs", n: s.langs, value: (build * P.lang / 100) * s.langs });
  if (s.rush) items.push({ key: "rush", value: build * P.rush / 100 });
  if (s.drone) items.push({ key: "drone", value: P.droneF });

  let monthly = 0;
  if (s.ai === "chat") { items.push({ key: "aiChat", value: P.chatS }); monthly = P.chatM; }
  if (s.ai === "avatar") { items.push({ key: "aiAvatar", value: P.avS }); monthly = P.avM; }

  // Транспорт: в радиуса — безплатно; извън него — целият път, отиване и връщане × цена на км
  const payKm = s.km > P.freeR ? s.km * 2 : 0;
  if (payKm) items.push({ key: "transport", n: payKm, value: payKm * P.kmRate });

  let total = items.reduce((t, x) => t + x.value, 0);
  if (total < P.min) { items.push({ key: "minimum", value: P.min - total }); total = P.min; }

  const round = (v) => Math.round(v * 100) / 100;
  return {
    selection: s,
    items: items.map((x) => ({ ...x, value: round(x.value) })),
    total: Math.round(total),
    monthly: Math.round(monthly),
    yearly: s.host === "hrum" ? Math.round(P.host) : 0,
  };
}

// Етикети на позициите (за страницата и за бележката в приложението)
export const ITEM_LABELS = {
  en: {
    build: () => "Tour build (navigation, mobile version)",
    buildGsv: () => "Tour build + panoramas on Google Maps",
    panos: (n) => `${n} ground 360° panoramas, retouched`,
    info: (n) => `${n} info points`,
    brand: () => "Branding",
    map: () => "Floor plan / map",
    langs: (n) => `${n} extra ${n === 1 ? "language" : "languages"}`,
    rush: () => "Express delivery (48 h)",
    drone: () => "Drone shoot — aerial 360° panorama",
    aiChat: () => "AI chat assistant — setup",
    aiAvatar: () => "AI avatar assistant — setup",
    transport: (n) => `Transport ${n} km (there and back)`,
    minimum: () => "Up to the minimum order",
  },
  bg: {
    build: () => "Изграждане на тура (навигация, мобилна версия)",
    buildGsv: () => "Изграждане на тура + панорами в Google Maps",
    panos: (n) => `${n} наземни 360° панорами с ретуш`,
    info: (n) => `${n} инфо точки`,
    brand: () => "Брандиране",
    map: () => "План / карта",
    langs: (n) => `${n} доп. ${n === 1 ? "език" : "езика"}`,
    rush: () => "Спешна изработка (48 ч)",
    drone: () => "Заснемане с дрон — 360° панорама от въздуха",
    aiChat: () => "AI чат асистент — изработка",
    aiAvatar: () => "AI аватар — изработка",
    transport: (n) => `Транспорт ${n} км (отиване и връщане)`,
    minimum: () => "До минималната поръчка",
  },
};

export const itemLabel = (lang, item) => (ITEM_LABELS[lang] || ITEM_LABELS.en)[item.key](item.n);
