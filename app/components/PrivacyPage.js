// Файл: app/components/PrivacyPage.js
// Политика за поверителност и бисквитки — /privacy (EN) и /bg/privacy (BG).
// Данните за администратора идват от app/lib/legal.js.

import Link from "next/link";
import { LEGAL } from "../lib/legal";

function content(lang) {
  const L = {
    name: LEGAL.name[lang],
    status: LEGAL.status[lang],
    address: LEGAL.address[lang],
    email: LEGAL.email,
    months: LEGAL.retentionMonths,
  };
  const mail = <a href={`mailto:${L.email}`}>{L.email}</a>;

  if (lang === "bg") {
    return {
      back: "← Начало",
      backHref: "/bg",
      index: "ПОВЕРИТЕЛНОСТ",
      h1: "Политика за поверителност и бисквитки",
      lead: `Как ${LEGAL.brand} обработва личните данни на посетителите на ${LEGAL.site}. Събираме само това, което ни трябва, за да ви отговорим.`,
      updated: `Последна промяна: ${LEGAL.updated.bg}`,
      sections: [
        {
          label: "01 Кой",
          title: "Администратор на данните",
          body: [
            <p key="a">
              {LEGAL.brand} е марката, под която работи {L.name} ({L.status}). Той е администраторът на личните данни, събирани чрез този сайт.
            </p>,
            <p key="b">
              Адрес за кореспонденция: {L.address}. Имейл: {mail}. На същия имейл можете да пишете за всичко, свързано с личните ви данни.
            </p>,
          ],
        },
        {
          label: "02 Какво",
          title: "Какви данни събираме и защо",
          body: [
            <ul key="l">
              <li>
                <strong>Контактна форма.</strong> Име (по желание), имейл и съобщение. Използваме ги, за да ви отговорим, и ги пазим в нашата система за клиенти. Основание: предприемане на стъпки по ваше искане преди сключване на договор и законен интерес да отговаряме на запитвания (чл. 6, ал. 1, б. „б“ и „е“ от Регламент (ЕС) 2016/679, GDPR).
              </li>
              <li>
                <strong>Калкулатор за виртуален тур.</strong> Име на обекта, населеното място (за транспорта), вашето име и телефон (по желание), имейл, съобщение, избраните опции и изчислената цена. Използваме ги, за да ви изпратим оферта и да проследим запитването. Основание: стъпки преди сключване на договор (чл. 6, ал. 1, б. „б“).
              </li>
              <li>
                <strong>Чат асистентът Ask HRUM.</strong> Текстът на съобщенията ви се изпраща на AI модел, за да се генерира отговор. Ако сами поискате студиото да се свърже с вас, името, имейлът и описанието на проекта ви се записват в нашата система за клиенти. Основание: законен интерес да отговаряме на въпроси и стъпки преди договор (чл. 6, ал. 1, б. „е“ и „б“). Самият разговор не се пази при нас.
              </li>
              <li>
                <strong>Демото „Тихия връх“ и асистентът Вела.</strong> Въпросите ви се изпращат на AI модел само за да се генерира отговор и не се записват при нас. Хотелът е измислен, моля не пишете лични данни.
              </li>
              <li>
                <strong>Технически данни.</strong> При всяко посещение сървърът получава IP адрес, вид браузър и час на заявката. Използват се за работата и защитата на сайта, например за ограничаване на спам и злоупотреби. Основание: законен интерес (чл. 6, ал. 1, б. „е“).
              </li>
              <li>
                <strong>Статистика за посещенията.</strong> Използваме Vercel Web Analytics, която брои посещенията обобщено, без бисквитки и без да ви проследява в други сайтове. Основание: законен интерес да знаем кои страници се четат (чл. 6, ал. 1, б. „е“).
              </li>
            </ul>,
            <p key="p">
              Не използваме данните ви за реклама, не ги продаваме и не вземаме автоматизирани решения за вас. Не събираме умишлено данни от деца под 16 години.
            </p>,
          ],
        },
        {
          label: "03 Кой още",
          title: "Получатели на данните",
          body: [
            <p key="i">За да работи сайтът, използваме следните доставчици. Те обработват данните само колкото е нужно за услугата си:</p>,
            <ul key="l">
              <li><strong>Vercel Inc.</strong> (САЩ): хостинг на сайта, сървърни журнали и статистиката за посещения.</li>
              <li><strong>Supabase</strong> (сървъри в Ирландия, ЕС): съхранение на запитванията от формата, калкулатора и чата в нашата система за клиенти.</li>
              <li><strong>Telegram</strong>: кратко известие до студиото, че има ново запитване. Известието не съдържа лични данни: без имена, имейли, телефони и текст на съобщения.</li>
              <li><strong>Anthropic PBC</strong> (САЩ): AI моделът, който отговаря в чата Ask HRUM и в демото. Anthropic не обучава модели с тези данни и ги изтрива до 30 дни, освен ако не се налага по закон или за спазване на правилата му за употреба.</li>
              <li><strong>Google</strong> (Gmail): кореспонденцията, когато ви отговаряме по имейл.</li>
              <li><strong>Sendinblue SAS (Brevo)</strong> (Франция, ЕС): изпращането на офертите и потвържденията по имейл, когато сте поискали цена от нас.</li>
              <li><strong>HeiGIT gGmbH</strong> (Германия, ЕС): изчисляването на разстоянието по пътя за транспорта в калкулатора. Получава само населеното място, което въведете, без имената и контактите ви.</li>
            </ul>,
            <p key="t">
              Някои от тези доставчици са извън Европейския съюз. Предаването на данни към тях става въз основа на стандартните договорни клаузи на Европейската комисия или на Рамката за защита на данните между ЕС и САЩ, когато доставчикът е сертифициран по нея.
            </p>,
          ],
        },
        {
          label: "04 Колко",
          title: "Колко време пазим данните",
          body: [
            <ul key="l">
              <li>Запитвания, които не са довели до сътрудничество: до {L.months} месеца от последния ни контакт, след което се изтриват.</li>
              <li>Данни на клиенти: докато трае работата заедно, а документите, които законът изисква (например фактури), за сроковете по закон.</li>
              <li>Съобщенията в чата при Anthropic: до 30 дни, както е описано по-горе.</li>
              <li>Сървърни журнали и данни за ограничаване на спама: кратко, обикновено до няколко дни.</li>
            </ul>,
          ],
        },
        {
          label: "05 Права",
          title: "Вашите права",
          body: [
            <p key="a">
              Имате право да поискате достъп до данните си, да ги коригирате или изтриете, да ограничите обработването им, да получите копие в удобен формат и да възразите срещу обработване на основание законен интерес. Пишете на {mail}. Ще отговорим до един месец.
            </p>,
            <p key="b">
              Можете да подадете жалба и до Комисията за защита на личните данни: гр. София 1592, бул. „Проф. Цветан Лазаров“ № 2,{" "}
              <a href="https://www.cpdp.bg" target="_blank" rel="noopener noreferrer">www.cpdp.bg</a>.
            </p>,
          ],
        },
        {
          label: "06 Бисквитки",
          title: "Бисквитки и данни в браузъра",
          body: [
            <p key="a">
              Сайтът <strong>не използва бисквитки</strong>, нито за реклама, нито за проследяване. Шрифтовете се зареждат от нашия сървър, а не от външни услуги.
            </p>,
            <ul key="l">
              <li>
                <strong>hrum-intro-seen</strong> (sessionStorage): помни, че вече сте видели въведението на началната страница, за да не се показва отново. Изтрива се, когато затворите раздела. Нужно е за нормалната работа на страницата.
              </li>
              <li>
                <strong>Vercel Web Analytics</strong>: не записва нищо в браузъра ви. Посещенията се броят обобщено по анонимизиран идентификатор, който не се пази дълго.
              </li>
            </ul>,
            <p key="b">
              Затова сайтът няма банер за бисквитки. Ако някога добавим бисквитки, които не са задължителни, ще поискаме съгласието ви предварително.
            </p>,
          ],
        },
        {
          label: "07 Цени",
          title: "Цените в калкулатора",
          body: [
            <p key="a">
              Цените, които показва калкулаторът за виртуален тур, са ориентировъчни и без ДДС. Не са обвързваща оферта. Окончателната цена се потвърждава писмено след уточняване на детайлите.
            </p>,
          ],
        },
        {
          label: "08 Промени",
          title: "Промени в политиката",
          body: [
            <p key="a">
              Когато променим тази политика, ще публикуваме новата версия на тази страница с новата дата на промяна.
            </p>,
          ],
        },
      ],
    };
  }

  return {
    back: "← Home",
    backHref: "/",
    index: "PRIVACY",
    h1: "Privacy and cookie policy",
    lead: `How ${LEGAL.brand} handles the personal data of visitors to ${LEGAL.site}. We collect only what we need to reply to you.`,
    updated: `Last updated: ${LEGAL.updated.en}`,
    sections: [
      {
        label: "01 Who",
        title: "Data controller",
        body: [
          <p key="a">
            {LEGAL.brand} is the brand under which {L.name} ({L.status}) works. He is the controller of the personal data collected through this website.
          </p>,
          <p key="b">
            Postal address: {L.address}. Email: {mail}. Write to the same address about anything related to your personal data.
          </p>,
        ],
      },
      {
        label: "02 What",
        title: "What we collect and why",
        body: [
          <ul key="l">
            <li>
              <strong>Contact form.</strong> Name (optional), email and message, used to reply to you and kept in our client system. Legal basis: steps taken at your request before entering into a contract, and our legitimate interest in answering enquiries (Art. 6(1)(b) and (f) GDPR).
            </li>
            <li>
              <strong>Virtual tour calculator.</strong> Property name, the town (for transport), your name and phone (optional), email, message, the options you chose and the calculated price, used to send you an offer and follow up your request. Legal basis: steps before entering into a contract (Art. 6(1)(b)).
            </li>
            <li>
              <strong>Ask HRUM chat assistant.</strong> The text of your messages is sent to an AI model to generate a reply. If you ask the studio to contact you, your name, email and project description are saved in our client system. Legal basis: legitimate interest in answering questions and steps before a contract (Art. 6(1)(f) and (b)). The conversation itself is not kept by us.
            </li>
            <li>
              <strong>The Tihiya Vrah demo and its assistant Vela.</strong> Your questions are sent to an AI model only to generate a reply and are not stored by us. The hotel is fictional, so please don’t enter personal data.
            </li>
            <li>
              <strong>Technical data.</strong> On every visit the server receives your IP address, browser type and time of the request. They are used to run and protect the site, for example to limit spam and abuse. Legal basis: legitimate interest (Art. 6(1)(f)).
            </li>
            <li>
              <strong>Visit statistics.</strong> We use Vercel Web Analytics, which counts visits in aggregate, without cookies and without tracking you across other websites. Legal basis: legitimate interest in knowing which pages are read (Art. 6(1)(f)).
            </li>
          </ul>,
          <p key="p">
            We don’t use your data for advertising, don’t sell it and don’t make automated decisions about you. We don’t knowingly collect data from children under 16.
          </p>,
        ],
      },
      {
        label: "03 Recipients",
        title: "Who else processes the data",
        body: [
          <p key="i">To run the site we use the following providers. They process data only as far as their service requires:</p>,
          <ul key="l">
            <li><strong>Vercel Inc.</strong> (USA): website hosting, server logs and visit statistics.</li>
            <li><strong>Supabase</strong> (servers in Ireland, EU): storage of requests from the form, the calculator and the chat in our client system.</li>
            <li><strong>Telegram</strong>: a short notice to the studio that a new request has arrived. It contains no personal data: no names, emails, phone numbers or message text.</li>
            <li><strong>Anthropic PBC</strong> (USA): the AI model that answers in the Ask HRUM chat and in the demo. Anthropic does not train models on this data and deletes it within 30 days, unless it has to keep it longer by law or to enforce its usage policy.</li>
            <li><strong>Google</strong> (Gmail): correspondence when we reply to you by email.</li>
            <li><strong>Sendinblue SAS (Brevo)</strong> (France, EU): sending offers and confirmations by email when you have asked us for a price.</li>
            <li><strong>HeiGIT gGmbH</strong> (Germany, EU): calculating the road distance for transport in the price calculator. It receives only the town you enter, not your name or contact details.</li>
          </ul>,
          <p key="t">
            Some of these providers are outside the European Union. Data is transferred to them on the basis of the European Commission’s standard contractual clauses or the EU–US Data Privacy Framework, where the provider is certified under it.
          </p>,
        ],
      },
      {
        label: "04 How long",
        title: "How long we keep data",
        body: [
          <ul key="l">
            <li>Requests that did not lead to working together: up to {L.months} months after our last contact, then deleted.</li>
            <li>Client data: for as long as we work together, and documents required by law (such as invoices) for the legal retention periods.</li>
            <li>Chat messages at Anthropic: up to 30 days, as described above.</li>
            <li>Server logs and spam-limiting data: briefly, usually up to a few days.</li>
          </ul>,
        ],
      },
      {
        label: "05 Rights",
        title: "Your rights",
        body: [
          <p key="a">
            You can ask for access to your data, correction or erasure, restriction of processing, a copy in a portable format, and you can object to processing based on legitimate interest. Write to {mail}. We will reply within one month.
          </p>,
          <p key="b">
            You can also complain to the Bulgarian Commission for Personal Data Protection: 2 Prof. Tsvetan Lazarov Blvd, Sofia 1592,{" "}
            <a href="https://www.cpdp.bg" target="_blank" rel="noopener noreferrer">www.cpdp.bg</a>, or to the authority in your country.
          </p>,
        ],
      },
      {
        label: "06 Cookies",
        title: "Cookies and browser storage",
        body: [
          <p key="a">
            This site <strong>does not use cookies</strong>, neither for advertising nor for tracking. Fonts are served from our own server, not from outside services.
          </p>,
          <ul key="l">
            <li>
              <strong>hrum-intro-seen</strong> (sessionStorage): remembers that you’ve already seen the intro on the home page so it isn’t shown again. It is removed when you close the tab and is needed for the page to work normally.
            </li>
            <li>
              <strong>Vercel Web Analytics</strong>: stores nothing in your browser. Visits are counted in aggregate using an anonymised identifier that is not kept for long.
            </li>
          </ul>,
          <p key="b">
            That’s why the site has no cookie banner. If we ever add non-essential cookies, we will ask for your consent first.
          </p>,
        ],
      },
      {
        label: "07 Prices",
        title: "Prices in the calculator",
        body: [
          <p key="a">
            Prices shown by the virtual tour calculator are estimates, excluding VAT, and are not a binding offer. The final price is confirmed in writing once the details are agreed.
          </p>,
        ],
      },
      {
        label: "08 Changes",
        title: "Changes to this policy",
        body: [
          <p key="a">
            When we change this policy, we will publish the new version on this page with a new date.
          </p>,
        ],
      },
    ],
  };
}

export default function PrivacyPage({ lang = "en" }) {
  const c = content(lang);
  const other = lang === "bg" ? "/privacy" : "/bg/privacy";

  return (
    <main className="product-page legal" lang={lang === "bg" ? "bg" : undefined}>
      <div className="wrap">
        <div className="product-topbar">
          <Link href={c.backHref} className="back-link">{c.back}</Link>
          <nav className="lang-switch" aria-label={lang === "bg" ? "Език" : "Language"}>
            {lang === "en" ? <span aria-current="page">EN</span> : <a href={other} hrefLang="en" lang="en">EN</a>}
            <span className="lang-switch-sep" aria-hidden="true">|</span>
            {lang === "bg" ? <span aria-current="page">BG</span> : <a href={other} hrefLang="bg" lang="bg">BG</a>}
          </nav>
        </div>

        <header className="product-hero">
          <span className="case-index">{c.index}</span>
          <h1>{c.h1}</h1>
          <p className="product-lede">{c.lead}</p>
          <p className="legal-updated">{c.updated}</p>
        </header>

        {c.sections.map((s) => (
          <section className="product-section" key={s.label}>
            <div className="product-section-label">
              <span className="mono">{s.label}</span>
            </div>
            <div className="legal-body">
              <h2>{s.title}</h2>
              {s.body}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
