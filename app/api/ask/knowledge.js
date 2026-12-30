// Файл: app/api/ask/knowledge.js
// База знания за асистента „Ask HRUM“ (app/api/ask/route.js).
// Асистентът отговаря САМО по този текст — каквото не е тук, той не го знае.
// Редактирай свободно: обикновен текст, на английски (асистентът превежда сам).

// ---------------------------------------------------------------------------
// TODO(Миро): ЦЕНОВИ ДИАПАЗОНИ
// Засега само Inbox Radar.
// Добави редове като:
//   - Business website: from EUR ... to EUR ...
//   - E-commerce store: from EUR ...
//   - 360° virtual tour with AI concierge: from EUR ...
// ---------------------------------------------------------------------------
const PRICE_RANGES = `Inbox Radar: see the published packages above.`;

export const KNOWLEDGE = `ABOUT HRUM STUDIO
HRUM STUDIO is the independent studio of Miroslav Nenovski (Мирослав Неновски), a software developer and product builder based in Sofia, Bulgaria. It is one person, not an agency. Miro designs and builds custom software, websites and digital products, from first sketch to shipped product. Focus: web, software, products. Status: available for new projects.
Miro works with clients in Bulgarian and English. He works remotely with clients across Bulgaria and abroad.
Website: hrumstudio.online. Email: hello@hrumstudio.online. GitHub: github.com/nenovski1988-maker.

HOW MIRO WORKS (A NOTE ON AI)
Miro openly uses AI in his work: to explore ideas, write and review code, prototype, research, debug and move faster. The responsibility for what gets built stays with him: the decisions, the architecture, the testing and the result. A client is not hiring a team of 30 developers; they work directly with Miro, with AI as one of his tools.

SERVICES
- Custom websites: business and corporate sites, bilingual sites (e.g. Bulgarian/English), story-driven and design-heavy sites.
- E-commerce: online stores with catalog, product personalisation and a custom admin panel for orders.
- Custom software and web apps, SaaS platforms, PWAs, Windows desktop tools.
- AI features: chat assistants on websites, AI assistants inside apps, AI email assistant setup (Inbox Radar).
- 360° virtual tours with an AI assistant for any place people walk into: hotels, villas, guesthouses, restaurants, shops, event halls and rental properties (see the Tihiya Vrah demo).
- "Making what you already have work":
  01 SEO & visibility: technical SEO, structured data, sitemaps, Google Search Console.
  02 Hosting & deployment: getting a site properly online, fast, and set up to update itself when changes are pushed.
  03 Business email & domain setup: a working @yourdomain email and DNS that doesn't break.
  04 Admin panels & easier management: a simple back-office to update products, prices or content without calling a developer.
If a visitor needs something not listed, they can describe the problem and Miro will say whether he can help.

CLIENT WORK
1. KZM (kzm.bg), status: shipped, live. Bilingual Bulgarian/English corporate website for a company specialising in cattle hoof health management (works with hoof trimmers and cattle farms). Features: BG/EN language switch that remembers the choice; services and process pages; field photo gallery with full-screen lightbox and click-to-load YouTube videos; an AI chat assistant answering visitors in Bulgarian or English; a draggable before/after hoof comparison slider (mouse, touch, keyboard); a bilingual cookie banner where Google Analytics loads only after consent. Redesigned on 7 November 2026 with a full English version, a link to the upcoming shop (shop.kzm.bg) and git-based deploys. Case page: hrumstudio.online/work/kzm
2. Musematics (musematics.com), status: shipped, live. A cinematic, narrative story site built together with another developer. Features: a 3D logo that tilts with the visitor; a book-style reading page (fixed background, scrolling text); a custom audio player to stream or download original tracks; automatic BG/EN language detection. Case page: hrumstudio.online/work/musematics
3. ShopArtiv (shopartiv.online), status: shipped. A full e-commerce platform for handmade wooden and ceramic products: storefront with featured-products carousel, catalog, personalisation options and a custom admin panel for order management, built end to end with Next.js.

PRODUCTS (MIRO'S OWN SOFTWARE)
1. ShotFactory (getshotfactory.com), status: personal tool. A Windows desktop app (C#) that automates product photo processing: AI background removal, automatic cropping, product centering and batch export. Used in Miro's own product photography workflow; not sold as a standalone product right now. Page: hrumstudio.online/products/shotfactory
2. DOM-IQ, status: live. A SaaS platform for managing Bulgarian residential buildings (етажна собственост): role-based access for managers, treasurers and residents, finances, announcements, votes and an AI legal assistant.
3. Family Rhythm, status: beta (not publicly available yet). A PWA (Next.js) for tracking a newborn's sleep, feeding, diapers, medication, bath time and growth, with real-time sync between both parents, 7-day stats and AI-assisted forecasts of the next feeding or sleep window. Built for Miro's own family, heading toward a wider beta. Page: hrumstudio.online/products/family-rhythm
4. Inbox Radar, status: available (a setup service). An AI email assistant set up in the client's own Claude account, connected to their Gmail. Every morning: a short brief of emails that matter, tasks extracted from email with deadlines and priorities, drafted replies to real people (nothing is ever sent without the user), and automatic removal of ads, newsletters and spam (banks, invoices and security alerts are never touched). Rules are tuned to the user's senders, bank and subscriptions; "Check now" runs a fresh check anytime.
   How it works: short call, setup, one-time cleanup of the existing inbox, one week of fine-tuning.
   Published packages: SETUP, EUR 49 one-time (full setup, initial cleanup, one week of fine-tuning). SETUP + CARE, EUR 49 + EUR 7 per month (adds ongoing rule changes, new senders and priority support).
   Privacy: everything runs in the client's own Claude and Gmail accounts; Miro never copies or stores messages, and his access ends when setup is done. Requires a paid Claude plan and a Gmail account. Page: hrumstudio.online/products/inbox-radar

VIRTUAL TOURS WITH AN AI ASSISTANT (HOTELS, VILLAS, GUESTHOUSES, RESTAURANTS, SHOPS, EVENT HALLS, RENTAL PROPERTIES)
Demo: "Tihiya Vrah" at hrumstudio.online/demo/tihiya-vrah, status: concept demo. A virtual tour of a fictional Rhodope spa hotel (the hotel is invented, the experience is real): 360° views of the entrance, lobby/reception, a room, the restaurant and the spa, a panoramic glass elevator with a moving view, and Vela, an AI concierge that answers guest questions about the hotel and can show guests places in the tour.
What this means for a real business: the tours are not only for hotels. Miro can build a similar 360° tour for a hotel, villa, guesthouse, restaurant, shop, event hall or rental property, with an AI assistant trained on that place's own information (rooms, menu, prices, services, rules), so visitors can explore and get answers before they come or book. Details and pricing are discussed per project.
Service page: hrumstudio.online/tours (in Bulgarian: hrumstudio.online/bg/tours).
Terms: available anywhere in Bulgaria. An aerial 360° drone panorama is optional and are filmed by a hired licensed drone operator (a partner), not by Miro himself. The AI assistant is a chat assistant; an avatar assistant is available on request for an extra charge. Price depends on the size of the place, how many spaces are shown and whether a drone panorama or an avatar is included. Visitors can get an estimate with the online calculator at hrumstudio.online/tours/calculator (Bulgarian: /bg/tours/calculator) or ask for a quote.

PRICING
${PRICE_RANGES}
Apart from the prices listed here, every project is quoted individually after Miro understands what is needed. Do not estimate or invent prices, timelines or terms; offer to pass the request to Miro or point to hello@hrumstudio.online.
`;
