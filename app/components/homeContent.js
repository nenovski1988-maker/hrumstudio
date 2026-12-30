// Файл: app/components/homeContent.js
// Текстовете на началната страница: "/" (en) и "/bg" (bg).
// Структурата е в HomePage.js.

export const HOME_CONTENT = {
  en: {
    nav: {
      tours: "TOURS",
      work: "WORK",
      products: "PRODUCTS",
      help: "FIX & IMPROVE",
      about: "ABOUT",
      cta: "Start a project",
      langLabel: "Language",
    },

    hero: {
      h1: ["Ideas worth", "building."],
      lede:
        "I design and build custom software, websites and digital products — and 360° virtual tours with an AI assistant for hotels, villas, restaurants, shops, event halls and rental properties.",
      toursButton: "360° virtual tours →",
      workButton: "See what I’ve built",
      meta: [
        ["BASED", "Sofia, Bulgaria"],
        ["FOCUS", "360° Tours · Web · Software"],
        ["STATUS", "Available for new projects"],
      ],
    },

    toursSection: {
      h2: "Step inside before you book.",
      text:
        "360° virtual tours with an AI assistant for hotels, villas, guesthouses, restaurants, shops, event halls and rental properties. Walk through the demo — the hotel is fictional, the experience is real.",
      ctaText: "Have a hotel, villa, restaurant, shop, hall or a property for rent? I can build one for yours.",
      ctaPrimary: "More about the tours →",
      ctaCalculator: "Calculate the price",
    },

    workSection: {
      h2: "Things I’ve built.",
      text:
        "Selected client work and shipped software — not a gallery of mockups.",
    },

    productsSection: {
      h2: "Software of my own.",
      text:
        "Products I design and build outside client work — some shipping, some still just for me.",
    },

    help: {
      h2: "What I can do for you.",
      text:
        "Not every project starts from zero. Some of the best work is making what you already have actually work.",
      items: [
        [
          "SEO & visibility",
          "Technical SEO, structured data, sitemaps, Search Console — the boring work that actually gets you found.",
        ],
        [
          "Hosting & deployment",
          "Getting your site properly online, fast, and set up to update itself when you push changes.",
        ],
        [
          "Business email & domain setup",
          "A working @yourdomain email and DNS that doesn’t break when you touch it.",
        ],
        [
          "Admin panels & easier management",
          "A simple back-office so you can update products, prices or content without calling a developer every time.",
        ],
      ],
      ctaText: "Don’t see what you need here? Tell me what’s not working.",
      cta: "Start a project",
    },

    about: {
      portraitAlt: "Мирослав Неновски — founder of HRUM STUDIO",
      eyebrow: "A note on the tools I use",
      quote:
        "“The fact that you aren’t familiar with that technology doesn’t make it non-technology.”",
      cite: "— Buckminster Fuller",
      lead: "I use AI in my work.",
      paragraphs: [
        "Not because I want to pretend one person can do the work of a 30-person software company. Quite the opposite — I want to be transparent about how I actually build things.",
        "We live in a sea of technology. AI is simply one of the tools that exists in that sea, and I don’t see much sense in deliberately leaving useful tools on the shore just to make the process look more traditional.",
        "I use AI to explore ideas, write and review code, prototype, research, debug and move faster. But the responsibility for what gets built remains mine — the decisions, the architecture, the testing, the result and, ultimately, the solution you receive.",
      ],
      final:
        "You are not hiring a team of 30 developers. You are working with me — with AI as one of the tools I use to build.",
      last: "I think you deserve to know that.",
    },

    contact: {
      eyebrow: "HAVE AN IDEA?",
      h2: "Let’s build it.",
    },

    carousel: { prev: "Previous", next: "Next" },

    work: [
      {
        index: "01 — KZM",
        title: "Corporate site for hoof health management.",
        description:
          "A bilingual Bulgarian/English business website for a company specialising in cattle hoof health management — redesigned in November 2026 with a before/after hoof comparison, a field gallery and privacy-first cookie consent.",
        tags: ["Bilingual BG/EN", "Corporate site", "Redesign 2026"],
        status: "SHIPPED",
        visual: "fill-kzm",
        image: "/kzm-hero.png",
        imagePosition: "left center",
        href: "/work/kzm",
      },
      {
        index: "02 — MUSEMATICS",
        title: "A cinematic story site, built with a collaborator.",
        description:
          "A narrative website for musematics.com, built together with another developer — a tilting 3D logo, a scroll-driven book-reading page, an embedded audio player and automatic BG/EN language detection.",
        tags: ["Built with a collaborator", "Bilingual BG/EN"],
        status: "SHIPPED",
        visual: "fill-muse",
        image: "/musematics-hero.png",
        href: "/work/musematics",
      },
      {
        index: "03 — SHOPARTIV",
        title: "E-commerce for handmade wood and ceramics.",
        description:
          "A full e-commerce platform for handmade wooden and ceramic products — storefront with a featured-products carousel, catalog, personalisation options and a custom admin panel for order management, built end to end.",
        tags: ["E-commerce", "Next.js"],
        status: "SHIPPED",
        visual: "fill-artiv",
        image: "/shopartiv-hero.jpg",
        href: "https://shopartiv.online",
        external: true,
      },
    ],

    tours: [
      {
        index: "01 — TIHIYA VRAH",
        title: "A hotel you can walk through — and talk to.",
        description:
          "A concept virtual tour of a fictional Rhodope spa hotel: 360° lobby, room, restaurant and spa, a panoramic glass elevator with a moving view, and Vela — an AI receptionist that answers guest questions and walks them through the hotel.",
        tags: ["360° virtual tour", "AI receptionist", "Concept demo"],
        status: "CONCEPT DEMO",
        visual: "fill-tour",
        image: "/tihiya-vrah-hero.jpg",
        href: "/demo/tihiya-vrah",
        external: true,
      },
    ],

    products: [
      {
        index: "01 — SHOTFACTORY",
        title: "Product photography, automated.",
        description:
          "A Windows desktop app that automates product image processing — AI background removal, cropping, centering and export — turning a manual studio workflow into a batch process. Currently running my own photo studio; not sold as a product right now.",
        tags: ["Windows desktop", "AI background removal", "C#"],
        status: "PERSONAL TOOL",
        visual: "fill-shot",
        logo: "/shotfactory-logo.png",
        pending: true,
        href: "/products/shotfactory",
      },
      {
        index: "02 — DOM-IQ",
        title: "Building management, without the group chat chaos.",
        description:
          "A SaaS platform for managing Bulgarian residential buildings (етажна собственост) — role-based access for managers, treasurers and residents, finances, announcements, votes and an AI legal assistant.",
        tags: ["SaaS", "Role-based access", "AI legal assistant"],
        status: "LIVE",
        visual: "fill-domiq",
      },
      {
        index: "03 — FAMILY RHYTHM",
        title: "Newborn care, tracked in one place.",
        description:
          "A PWA for tracking a newborn's sleep, feeding, medications and growth, with real-time sync between parents. Built for my own family, now moving toward a wider beta.",
        tags: ["PWA", "Real-time sync"],
        status: "BETA",
        visual: "fill-family",
        logo: "/family-rhythm-logo.png",
        pending: true,
        href: "/products/family-rhythm",
      },
      {
        index: "04 — INBOX RADAR",
        title: "Your inbox, sorted before your first coffee.",
        description:
          "An AI email assistant set up for your Gmail — a morning brief of the emails that matter, tasks from email, drafted replies and automatic cleanup of ads and spam. Set up and tuned to your senders, bank and subscriptions.",
        tags: ["AI assistant", "Gmail", "Setup service"],
        status: "AVAILABLE",
        visual: "fill-radar",
        image: "/inbox-radar-hero.png",
        href: "/products/inbox-radar",
      },
    ],
  },

  bg: {
    nav: {
      tours: "ТУРОВЕ",
      work: "ПРОЕКТИ",
      products: "ПРОДУКТИ",
      help: "ПОДОБРЕНИЯ",
      about: "ЗА МЕН",
      cta: "Започнете проект",
      langLabel: "Език",
    },

    hero: {
      h1: ["Идеи, които заслужават", "да оживеят."],
      lede:
        "Проектирам и изработвам софтуер, сайтове и дигитални продукти по поръчка, както и 360° виртуални турове с AI асистент за хотели, вили, ресторанти, магазини, зали за събития и имоти под наем.",
      toursButton: "360° виртуални турове →",
      workButton: "Вижте какво съм направил",
      meta: [
        ["БАЗА", "София, България"],
        ["ФОКУС", "360° турове · Уеб · Софтуер"],
        ["СТАТУС", "Приемам нови проекти"],
      ],
    },

    toursSection: {
      h2: "Разгледайте, преди да резервирате.",
      text:
        "360° виртуални турове с AI асистент за хотели, вили, къщи за гости, ресторанти, магазини, зали за събития и имоти под наем. Разходете се из демото: хотелът е измислен, но преживяването е истинско.",
      ctaText: "Имате хотел, вила, ресторант, магазин, зала или имот под наем? Мога да направя такъв тур и за вас.",
      ctaPrimary: "Повече за туровете →",
      ctaCalculator: "Изчислете цената",
    },

    workSection: {
      h2: "Какво съм направил.",
      text:
        "Избрани проекти за клиенти и работещ софтуер, а не галерия с макети.",
    },

    productsSection: {
      h2: "Моят собствен софтуер.",
      text:
        "Продукти, които проектирам и изграждам извън клиентските проекти. Някои вече се ползват, други засега са само за мен.",
    },

    help: {
      h2: "С какво мога да помогна.",
      text:
        "Не всеки проект започва от нулата. Понякога най-добрата работа е да накараш това, което вече имаш, наистина да работи.",
      items: [
        [
          "SEO и видимост",
          "Техническо SEO, структурирани данни, sitemap, Search Console: скучната работа, благодарение на която ви намират.",
        ],
        [
          "Хостинг и публикуване",
          "Сайтът ви е онлайн, бърз и се обновява сам, когато качите промени.",
        ],
        [
          "Фирмен имейл и домейн",
          "Работещ имейл @вашиятдомейн и DNS настройки, които не се чупят при първата промяна.",
        ],
        [
          "Админ панели и по-лесно управление",
          "Прост административен панел, от който сами променяте продукти, цени и съдържание, без да звъните на програмист.",
        ],
      ],
      ctaText: "Не виждате това, което ви трябва? Кажете ми какво не работи.",
      cta: "Започнете проект",
    },

    about: {
      portraitAlt: "Мирослав Неновски, основател на HRUM STUDIO",
      eyebrow: "Няколко думи за инструментите, които ползвам",
      quote:
        "„Това, че не познавате дадена технология, не я прави по-малко технология.“",
      cite: "— Бъкминстър Фулър",
      lead: "В работата си използвам AI.",
      paragraphs: [
        "Не защото искам да се преструвам, че един човек може да свърши работата на софтуерна фирма с 30 души. Точно обратното: искам да съм открит за това как реално изграждам нещата.",
        "Живеем в море от технологии. AI е просто един от инструментите в това море и не виждам смисъл да оставям полезни инструменти на брега само за да изглежда процесът по-традиционен.",
        "Използвам AI, за да проучвам идеи, да пиша и преглеждам код, да правя прототипи, да търся информация, да откривам грешки и да работя по-бързо. Но отговорността за това, което се изгражда, остава моя: решенията, архитектурата, тестването, резултатът и в крайна сметка решението, което получавате.",
      ],
      final:
        "Не наемате екип от 30 програмисти. Работите с мен, а AI е един от инструментите, с които изграждам.",
      last: "Мисля, че заслужавате да го знаете.",
    },

    contact: {
      eyebrow: "ИМАТЕ ИДЕЯ?",
      h2: "Да я направим.",
    },

    carousel: { prev: "Предишен", next: "Следващ" },

    work: [
      {
        index: "01 — KZM",
        title: "Корпоративен сайт за грижа за копитата.",
        description:
          "Двуезичен сайт (български и английски) за фирма, която се занимава със здравето на копитата при говедата. Обновен през ноември 2026 г. със сравнение „преди и след“, галерия от терена и съгласие за бисквитки, което пази личните данни.",
        tags: ["Двуезичен BG/EN", "Корпоративен сайт", "Редизайн 2026"],
        status: "ГОТОВ",
        visual: "fill-kzm",
        image: "/kzm-hero.png",
        imagePosition: "left center",
        href: "/work/kzm",
      },
      {
        index: "02 — MUSEMATICS",
        title: "Кинематографичен сайт-история, направен в екип.",
        description:
          "Сайт-разказ за musematics.com, изграден заедно с друг програмист: накланящо се 3D лого, страница за четене на книга, която се движи със скрола, вграден аудио плейър и автоматично разпознаване на езика (BG/EN).",
        tags: ["Съвместен проект", "Двуезичен BG/EN"],
        status: "ГОТОВ",
        visual: "fill-muse",
        image: "/musematics-hero.png",
        href: "/work/musematics",
      },
      {
        index: "03 — SHOPARTIV",
        title: "Онлайн магазин за ръчно изработени изделия от дърво и керамика.",
        description:
          "Цялостен онлайн магазин за ръчно изработени изделия от дърво и керамика: витрина с карусел на избрани продукти, каталог, възможност за персонализиране и собствен админ панел за поръчките. Изграден изцяло от мен.",
        tags: ["Онлайн магазин", "Next.js"],
        status: "ГОТОВ",
        visual: "fill-artiv",
        image: "/shopartiv-hero.jpg",
        href: "https://shopartiv.online",
        external: true,
      },
    ],

    tours: [
      {
        index: "01 — ТИХИЯ ВРЪХ",
        title: "Хотел, из който можете да се разходите и с който можете да говорите.",
        description:
          "Концептуален виртуален тур на измислен СПА хотел в Родопите: 360° лоби, стая, ресторант и СПА, панорамен стъклен асансьор с движеща се гледка и Вела, AI рецепционист, който отговаря на въпросите на гостите и ги развежда из хотела.",
        tags: ["360° виртуален тур", "AI рецепционист", "Демо"],
        status: "ДЕМО",
        visual: "fill-tour",
        image: "/tihiya-vrah-hero.jpg",
        href: "/demo/tihiya-vrah",
        external: true,
      },
    ],

    products: [
      {
        index: "01 — SHOTFACTORY",
        title: "Продуктова фотография на автопилот.",
        description:
          "Десктоп приложение за Windows, което автоматизира обработката на продуктови снимки: премахване на фона с AI, изрязване, центриране и експорт. Така ръчната работа в студиото става пакетна обработка. В момента го ползвам в собственото си фотостудио и не се продава.",
        tags: ["Windows", "Премахване на фон с AI", "C#"],
        status: "ЛИЧЕН ИНСТРУМЕНТ",
        visual: "fill-shot",
        logo: "/shotfactory-logo.png",
        pending: true,
        href: "/products/shotfactory",
      },
      {
        index: "02 — DOM-IQ",
        title: "Управление на етажна собственост без хаоса в груповия чат.",
        description:
          "SaaS платформа за управление на етажна собственост: достъп по роли за управител, касиер и живущи, финанси, обяви, гласувания и AI асистент по правни въпроси.",
        tags: ["SaaS", "Достъп по роли", "AI правен асистент"],
        status: "РАБОТИ",
        visual: "fill-domiq",
      },
      {
        index: "03 — FAMILY RHYTHM",
        title: "Грижата за бебето на едно място.",
        description:
          "PWA приложение за следене на съня, храненето, лекарствата и растежа на новородено, със синхронизация в реално време между двамата родители. Направено за моето семейство, а скоро и за по-широк бета тест.",
        tags: ["PWA", "Синхронизация в реално време"],
        status: "БЕТА",
        visual: "fill-family",
        logo: "/family-rhythm-logo.png",
        pending: true,
        href: "/products/family-rhythm",
      },
      {
        index: "04 — INBOX RADAR",
        title: "Пощата ви е подредена още преди първото кафе.",
        description:
          "AI асистент за вашия Gmail: сутрешно резюме на важните писма, задачи от имейлите, чернови на отговори и автоматично почистване на реклами и спам. Настройвам го според вашите податели, банка и абонаменти.",
        tags: ["AI асистент", "Gmail", "Услуга по настройка"],
        status: "НАЛИЧЕН",
        visual: "fill-radar",
        image: "/inbox-radar-hero.png",
        href: "/products/inbox-radar",
      },
    ],
  },
};
