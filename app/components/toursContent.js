// Файл: app/components/toursContent.js
// Текстовете на страниците за виртуални турове: /tours (EN) и /bg/tours (BG).
// Структурата е в ToursPage.js, метаданните — в app/tours/page.js и app/bg/tours/page.js.

export const SITE = "https://www.hrumstudio.online";
export const TOURS_URL = { en: `${SITE}/tours`, bg: `${SITE}/bg/tours` };

export const TOURS_ALTERNATES = {
  en: TOURS_URL.en,
  bg: TOURS_URL.bg,
  "x-default": TOURS_URL.en,
};

export const TOURS_CONTENT = {
  en: {
    lang: "en",
    title: "360° Virtual Tours for Hotels with an AI Concierge | HRUM STUDIO",
    description:
      "A 360° virtual tour of your hotel with an AI concierge that answers guests' questions day and night. Interior 360° photography, optional drone views, built into your website. Across Bulgaria.",
    serviceName: "360° virtual tours for hotels with an AI concierge",
    index: "360° VIRTUAL TOURS",
    h1: "Let guests walk through your hotel before they book.",
    lead: "A 360° virtual tour of your hotel, with an AI concierge that answers guests' questions about rooms, prices and services, day and night, in their own language.",
    labels: {
      get: "WHAT YOU GET",
      demo: "SEE IT WORKING",
      how: "HOW IT WORKS",
      faq: "QUESTIONS HOTELS ASK",
    },
    get: [
      "A 360° tour of the spaces that sell your hotel: entrance, reception, rooms, restaurant, spa, pool.",
      "Drone views of the building and its surroundings, filmed by a licensed partner operator (optional).",
      "An AI concierge trained on your own information: rooms, prices, services, house rules. It can take guests straight to the right spot in the tour.",
      "Built into your website. Works on phones and computers, nothing to install.",
      "An avatar concierge is available on request, as an upgrade.",
    ],
    demo: {
      title: "Tihiya Vrah",
      text: "A concept demo for a fictional spa hotel in the Rhodopes. The hotel is invented; the tour and the AI concierge are real. Ask Vela about the rooms or the spa.",
      alt: "Tihiya Vrah virtual tour",
      button: "Open the demo →",
    },
    how: [
      ["Call", "What you want to show and what guests ask most."],
      ["Shoot", "360° photography on site, plus drone footage if included."],
      ["Build", "The tour and a concierge trained on your information."],
      ["Launch", "On your website, kept up to date when prices or services change."],
    ],
    faq: [
      [
        "How much does it cost?",
        "It depends on the size of the hotel, how many spaces are shown, and whether drone footage or an avatar is included. Tell me about your hotel and you'll get a quote.",
      ],
      ["Do guests need to install anything?", "No. It opens in the browser."],
      [
        "Can the concierge take bookings?",
        "It answers questions and points guests to your booking channel. It doesn't confirm reservations itself.",
      ],
      ["Which languages does it speak?", "It replies in the guest's language."],
      [
        "What happens when prices change?",
        "The concierge's information is updated as part of support.",
      ],
      ["Do you work outside the Rhodopes?", "Yes, across Bulgaria."],
    ],
    cta: {
      title: "Want this for your hotel?",
      button: "Ask for a quote",
      modalTitle: "Ask for a quote.",
    },
  },

  bg: {
    lang: "bg",
    title: "Виртуален 360° тур за хотели с AI рецепционист | HRUM STUDIO",
    description:
      "Виртуален 360° тур на хотела ви и AI рецепционист, който отговаря на въпросите на гостите денонощно. 360° заснемане, дрон по желание, вграден в сайта ви. В цяла България.",
    serviceName: "Виртуален 360° тур за хотели с AI рецепционист",
    index: "ВИРТУАЛНИ 360° ТУРОВЕ",
    h1: "Нека гостите разгледат хотела ви, преди да резервират.",
    lead: "Виртуален 360° тур на хотела ви и AI рецепционист, който отговаря на въпросите на гостите за стаите, цените и услугите денем и нощем, на техния език.",
    labels: {
      get: "КАКВО ПОЛУЧАВАТЕ",
      demo: "ВИЖТЕ ГО В ДЕЙСТВИЕ",
      how: "КАК ПРОТИЧА",
      faq: "ВЪПРОСИ, КОИТО ХОТЕЛИЕРИТЕ ЗАДАВАТ",
    },
    get: [
      "360° тур на местата, които продават хотела: входа, рецепцията, стаите, ресторанта, СПА-то, басейна.",
      "Кадри от дрон на сградата и околността, заснети от лицензиран оператор партньор (по желание).",
      "AI рецепционист, обучен с вашата информация: стаи, цени, услуги, правила. Може да заведе госта директно до точното място в тура.",
      "Вграден в сайта ви. Работи на телефон и компютър, без нищо за инсталиране.",
      "Рецепционист с аватар е възможен при желание, срещу допълнително заплащане.",
    ],
    demo: {
      title: "„Тихия връх“",
      text: "Концептуално демо за измислен спа хотел в Родопите. Хотелът е измислен, но турът и AI рецепционистът са истински. Попитайте Вела за стаите или СПА-то.",
      alt: "Виртуален тур на „Тихия връх“",
      button: "Към демото →",
    },
    how: [
      ["Разговор", "Какво искате да покажете и какво питат гостите най-често."],
      ["Заснемане", "360° снимки на място и кадри от дрон, ако са включени."],
      ["Изработка", "Турът и рецепционист, обучен с вашата информация."],
      ["Публикуване", "В сайта ви, с обновяване при промяна на цени или услуги."],
    ],
    faq: [
      [
        "Колко струва?",
        "Зависи от големината на хотела, колко места се показват и дали са включени кадри от дрон или аватар. Разкажете ми за хотела си и ще получите оферта.",
      ],
      ["Трябва ли гостите да инсталират нещо?", "Не. Отваря се в браузъра."],
      [
        "Може ли рецепционистът да приема резервации?",
        "Той отговаря на въпроси и насочва гостите към вашия канал за резервации. Сам не потвърждава резервации.",
      ],
      ["На какви езици говори?", "Отговаря на езика на госта."],
      [
        "Какво става, когато цените се променят?",
        "Информацията на рецепциониста се обновява като част от поддръжката.",
      ],
      ["Работите ли извън Родопите?", "Да, в цяла България."],
    ],
    cta: {
      title: "Искате ли това за вашия хотел?",
      button: "Поискайте оферта",
      modalTitle: "Поискайте оферта.",
    },
  },
};

// Метаданни за страницата на даден език (title е absolute — без шаблона от layout.js)
export function toursMetadata(lang) {
  const c = TOURS_CONTENT[lang];
  const url = TOURS_URL[lang];
  return {
    title: { absolute: c.title },
    description: c.description,
    alternates: {
      canonical: url,
      languages: TOURS_ALTERNATES,
    },
    openGraph: {
      title: c.title,
      description: c.description,
      url,
      siteName: "HRUM STUDIO",
      type: "website",
      locale: lang === "bg" ? "bg_BG" : "en_US",
      alternateLocale: lang === "bg" ? ["en_US"] : ["bg_BG"],
      images: ["/tihiya-vrah-hero.jpg"],
    },
    twitter: {
      card: "summary_large_image",
      title: c.title,
      description: c.description,
      images: ["/tihiya-vrah-hero.jpg"],
    },
  };
}

// JSON-LD: Service + FAQPage
export function toursJsonLd(lang) {
  const c = TOURS_CONTENT[lang];
  const url = TOURS_URL[lang];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: c.serviceName,
        serviceType: "360° virtual tour with AI concierge",
        description: c.description,
        url,
        inLanguage: lang,
        image: `${SITE}/tihiya-vrah-hero.jpg`,
        provider: {
          "@type": "Organization",
          name: "HRUM STUDIO",
          url: SITE,
        },
        areaServed: { "@type": "Country", name: "Bulgaria" },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        inLanguage: lang,
        mainEntity: c.faq.map(([q, a]) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };
}
