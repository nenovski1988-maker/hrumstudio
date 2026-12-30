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
    title: "360° Virtual Tours with an AI Assistant for Hotels, Venues and Properties | HRUM STUDIO",
    description:
      "360° virtual tours with an AI assistant for any place people walk into: hotels, villas, guesthouses, restaurants, shops, event halls and rental properties. Interior 360° photography, optional drone view, built into your website. Across Bulgaria.",
    serviceName: "360° virtual tours with an AI assistant for hotels, venues and properties",
    index: "360° VIRTUAL TOURS",
    h1: "Let people walk through your place before they come.",
    lead: "A 360° virtual tour of your hotel, villa, guesthouse, restaurant, shop, event hall or rental property, with an AI assistant that answers visitors' questions day and night, in their own language.",
    labels: {
      get: "WHAT YOU GET",
      demo: "SEE IT WORKING",
      how: "HOW IT WORKS",
      faq: "COMMON QUESTIONS",
    },
    get: [
      "A 360° tour of the spaces that sell your place: the entrance, the rooms or halls, the restaurant, the shop floor, the garden or the pool.",
      "For hotels, villas, guesthouses, restaurants, shops, event halls and properties for rent: any place people want to see before they come.",
      "An aerial 360° panorama from a drone, shot by a licensed partner operator (optional).",
      "An AI assistant trained on your own information: rooms, menus, prices, services, rules. It can take visitors straight to the right spot in the tour.",
      "Built into your website. Works on phones and computers, nothing to install.",
      "An avatar assistant is available on request, as an upgrade.",
    ],
    demo: {
      title: "Tihiya Vrah",
      text: "A concept demo for a fictional spa hotel in the Rhodopes. The hotel is invented; the tour and the AI receptionist are real. Ask Vela about the rooms or the spa. The same works for a villa, a restaurant, a shop or an event hall.",
      alt: "Tihiya Vrah virtual tour",
      button: "Open the demo →",
    },
    how: [
      ["Call", "What you want to show and what people ask you most."],
      ["Shoot", "360° photography on site, plus a drone panorama if included."],
      ["Build", "The tour and an assistant trained on your information."],
      ["Launch", "On your website, kept up to date when prices or services change."],
    ],
    faq: [
      [
        "How much does it cost?",
        "It depends on the size of the place, how many spaces are shown, and whether a drone panorama or an avatar is included. You can calculate an estimate online or ask for a quote.",
      ],
      [
        "Is it only for hotels?",
        "No. It works for any place people walk into: villas, guesthouses, restaurants, shops, event halls and properties for rent.",
      ],
      ["Do visitors need to install anything?", "No. It opens in the browser."],
      [
        "Can the assistant take bookings?",
        "It answers questions and points visitors to your booking or contact channel. It doesn't confirm reservations itself.",
      ],
      ["Which languages does it speak?", "It replies in the visitor's language."],
      [
        "What happens when prices change?",
        "The assistant's information is updated as part of support.",
      ],
      ["Where do you work?", "Across Bulgaria."],
    ],
    cta: {
      title: "Want this for your place?",
      button: "Ask for a quote",
      modalTitle: "Ask for a quote.",
    },
  },

  bg: {
    lang: "bg",
    title: "Виртуален 360° тур с AI асистент за хотели, заведения и имоти | HRUM STUDIO",
    description:
      "Виртуален 360° тур с AI асистент за всяко място, в което влизат хора: хотели, вили, къщи за гости, ресторанти, магазини, зали за събития и имоти под наем. 360° заснемане, дрон по желание, вграден в сайта ви. В цяла България.",
    serviceName: "Виртуален 360° тур с AI асистент за хотели, заведения и имоти",
    index: "ВИРТУАЛНИ 360° ТУРОВЕ",
    h1: "Нека хората разгледат мястото ви, преди да дойдат.",
    lead: "Виртуален 360° тур на хотела, вилата, къщата за гости, ресторанта, магазина, залата или имота ви под наем, с AI асистент, който отговаря на въпросите на посетителите денем и нощем, на техния език.",
    labels: {
      get: "КАКВО ПОЛУЧАВАТЕ",
      demo: "ВИЖТЕ ГО В ДЕЙСТВИЕ",
      how: "КАК ПРОТИЧА",
      faq: "ЧЕСТИ ВЪПРОСИ",
    },
    get: [
      "360° тур на местата, които продават обекта ви: входа, стаите или залите, ресторанта, търговската площ, градината или басейна.",
      "За хотели, вили, къщи за гости, ресторанти, магазини, зали за събития и имоти под наем: всяко място, което хората искат да видят, преди да дойдат.",
      "360° панорама от въздуха с дрон, заснета от лицензиран оператор партньор (по желание).",
      "AI асистент, обучен с вашата информация: стаи, меню, цени, услуги, правила. Може да заведе посетителя директно до точното място в тура.",
      "Вграден в сайта ви. Работи на телефон и компютър, без нищо за инсталиране.",
      "Асистент с аватар е възможен при желание, срещу допълнително заплащане.",
    ],
    demo: {
      title: "„Тихия връх“",
      text: "Концептуално демо за измислен спа хотел в Родопите. Хотелът е измислен, но турът и AI рецепционистът са истински. Попитайте Вела за стаите или СПА-то. Същото може да се направи за вила, ресторант, магазин или зала.",
      alt: "Виртуален тур на „Тихия връх“",
      button: "Към демото →",
    },
    how: [
      ["Разговор", "Какво искате да покажете и какво ви питат най-често."],
      ["Заснемане", "360° снимки на място и панорама с дрон, ако е включена."],
      ["Изработка", "Турът и асистент, обучен с вашата информация."],
      ["Публикуване", "В сайта ви, с обновяване при промяна на цени или услуги."],
    ],
    faq: [
      [
        "Колко струва?",
        "Зависи от големината на обекта, колко места се показват и дали има панорама с дрон или аватар. Можете да изчислите ориентировъчна цена онлайн или да поискате оферта.",
      ],
      [
        "Само за хотели ли е?",
        "Не. Подходящо е за всяко място, в което влизат хора: вили, къщи за гости, ресторанти, магазини, зали за събития и имоти под наем.",
      ],
      ["Трябва ли посетителите да инсталират нещо?", "Не. Отваря се в браузъра."],
      [
        "Може ли асистентът да приема резервации?",
        "Той отговаря на въпроси и насочва посетителите към вашия канал за резервации или контакт. Сам не потвърждава резервации.",
      ],
      ["На какви езици говори?", "Отговаря на езика на посетителя."],
      [
        "Какво става, когато цените се променят?",
        "Информацията на асистента се обновява като част от поддръжката.",
      ],
      ["Къде работите?", "В цяла България."],
    ],
    cta: {
      title: "Искате ли това за вашето място?",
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
        serviceType: "360° virtual tour with AI assistant",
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
