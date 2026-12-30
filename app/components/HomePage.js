// Файл: app/components/HomePage.js
// Началната страница: "/" (lang="en") и "/bg" (lang="bg").
// Текстовете са в homeContent.js. Ред на секциите: hero → турове → проекти →
// продукти → подобрения → за мен → контакт.

import Image from "next/image";
import Link from "next/link";
import CaseCarousel from "./CaseCarousel";
import ScrollReveal from "./ScrollReveal";
import HeroIntro from "./HeroIntro";
import ContactModal from "./ContactModal";
import { HOME_CONTENT } from "./homeContent";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://www.hrumstudio.online/#person",
      name: "Мирослав Неновски",
      jobTitle: "Software Developer & Product Builder",
      url: "https://www.hrumstudio.online",
      image: "https://www.hrumstudio.online/logo.png",
      worksFor: { "@id": "https://www.hrumstudio.online/#organization" },
      sameAs: ["https://github.com/nenovski1988-maker"],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Sofia",
        addressCountry: "BG",
      },
    },
    {
      "@type": "Organization",
      "@id": "https://www.hrumstudio.online/#organization",
      name: "HRUM STUDIO",
      url: "https://www.hrumstudio.online",
      logo: "https://www.hrumstudio.online/logo.png",
      founder: { "@id": "https://www.hrumstudio.online/#person" },
      email: "hello@hrumstudio.online",
      description:
        "Independent software developer and product builder based in Bulgaria. Custom software, websites, digital products and 360° virtual tours for hotels, venues and properties.",
      sameAs: ["https://github.com/nenovski1988-maker"],
    },
  ],
};

export default function HomePage({ lang = "en" }) {
  const bg = lang === "bg";
  const c = HOME_CONTENT[bg ? "bg" : "en"];
  const toursHref = bg ? "/bg/tours" : "/tours";
  const calcHref = bg ? "/bg/tours/calculator" : "/tours/calculator";

  return (
    <div lang={bg ? "bg" : undefined}>
      {/* Hero интро (anime.js) — трябва да е първо в страницата */}
      <HeroIntro />
      <noscript>
        <style>{`#hero-intro{display:none}`}</style>
      </noscript>

      {!bg && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      )}

      {/* =====================================================
          NAV
      ===================================================== */}

      <nav>
        <div className="wrap">
          <a className="logo" href="#">
            <Image
              src="/logo.png"
              alt="HRUM STUDIO"
              width={1130}
              height={437}
              priority
            />
          </a>

          <div className="nav-links">
            <Link href={toursHref}>{c.nav.tours}</Link>
            <a href="#work">{c.nav.work}</a>
            <a href="#products">{c.nav.products}</a>
            <a href="#help">{c.nav.help}</a>
            <a href="#about">{c.nav.about}</a>
          </div>

          <div className="lang-switch nav-lang" role="group" aria-label={c.nav.langLabel}>
            {bg ? (
              // Пълно презареждане нарочно: така и чатът сменя езика си.
              // eslint-disable-next-line @next/next/no-html-link-for-pages
              <a href="/" hrefLang="en" lang="en">
                EN
              </a>
            ) : (
              <span aria-current="page">EN</span>
            )}
            <span className="lang-switch-sep" aria-hidden="true">
              |
            </span>
            {bg ? (
              <span aria-current="page">BG</span>
            ) : (
              <a href="/bg" hrefLang="bg" lang="bg">
                BG
              </a>
            )}
          </div>

          <a className="nav-cta" href="#contact">
            {c.nav.cta}
          </a>
        </div>
      </nav>


      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="hero">
        <div className="hero-mark" aria-hidden="true">
          <Image
            src="/hero-mark.png"
            alt=""
            width={746}
            height={549}
            priority
          />
        </div>

        <div className="wrap hero-inner">
          <h1>
            {c.hero.h1[0]}
            <br />
            {c.hero.h1[1]}
          </h1>

          <p className="hero-lede">{c.hero.lede}</p>

          <div className="hero-ctas">
            <Link className="btn btn-primary" href={toursHref}>
              {c.hero.toursButton}
            </Link>

            <a className="btn btn-secondary" href="#work">
              {c.hero.workButton}
            </a>
          </div>
        </div>

        <div className="hero-meta">
          {c.hero.meta.map(([label, value]) => (
            <div key={label}>
              <span className="mono">{label}</span>
              <span className="val">{value}</span>
            </div>
          ))}
        </div>
      </section>


      {/* =====================================================
          VIRTUAL TOURS
      ===================================================== */}

      <section className="work" id="tours">
        <div className="wrap">
          <div className="work-head">
            <h2>{c.toursSection.h2}</h2>
            <p>{c.toursSection.text}</p>
          </div>

          <CaseCarousel items={c.tours} labels={c.carousel} />

          <div className="capabilities-cta">
            <p>{c.toursSection.ctaText}</p>

            <div className="capabilities-cta-actions">
              <Link className="btn btn-primary" href={toursHref}>
                {c.toursSection.ctaPrimary}
              </Link>

              <Link className="btn btn-secondary" href={calcHref}>
                {c.toursSection.ctaCalculator}
              </Link>
            </div>
          </div>
        </div>
      </section>


      {/* =====================================================
          SELECTED WORK
      ===================================================== */}

      <section className="work" id="work">
        <div className="wrap">
          <div className="work-head">
            <h2>{c.workSection.h2}</h2>
            <p>{c.workSection.text}</p>
          </div>

          <CaseCarousel items={c.work} labels={c.carousel} />
        </div>
      </section>


      {/* =====================================================
          PRODUCTS
      ===================================================== */}

      <section className="work" id="products">
        <div className="wrap">
          <div className="work-head">
            <h2>{c.productsSection.h2}</h2>
            <p>{c.productsSection.text}</p>
          </div>

          <CaseCarousel items={c.products} labels={c.carousel} />
        </div>
      </section>


      {/* =====================================================
          WHAT I CAN DO FOR YOU
      ===================================================== */}

      <section className="work capabilities" id="help">
        <div className="wrap">
          <div className="work-head">
            <h2>{c.help.h2}</h2>
            <p>{c.help.text}</p>
          </div>

          <div className="product-features">
            {c.help.items.map(([title, text], i) => (
              <div className="product-feature" key={title}>
                <span className="feature-number">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>

          <div className="capabilities-cta">
            <p>{c.help.ctaText}</p>

            <a className="btn btn-primary" href="#contact">
              {c.help.cta}
            </a>
          </div>
        </div>
      </section>


      {/* =====================================================
          HOW I BUILD
      ===================================================== */}

      <section className="ai-note" id="about">
        <div className="wrap">
          <div className="ai-note-grid">
            <div className="ai-note-portrait">
              <Image
                src="/miro.png"
                alt={c.about.portraitAlt}
                width={941}
                height={1672}
                className="portrait-photo"
              />
            </div>

            <div className="ai-note-content">
              <p className="eyebrow">{c.about.eyebrow}</p>

              <blockquote>
                {c.about.quote}
                <cite>{c.about.cite}</cite>
              </blockquote>

              <div className="ai-note-copy">
                <p className="ai-note-lead">
                  <strong>{c.about.lead}</strong>
                </p>

                {c.about.paragraphs.map((text) => (
                  <p key={text}>{text}</p>
                ))}

                <p className="ai-note-final">
                  <strong>{c.about.final}</strong>
                </p>

                <p>{c.about.last}</p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* =====================================================
          FINAL CTA
      ===================================================== */}

      <section className="contact" id="contact">
        <div className="wrap">
          <div className="contact-inner">
            <p className="mono">{c.contact.eyebrow}</p>

            <h2>{c.contact.h2}</h2>

            <ContactModal lang={bg ? "bg" : "en"} />
          </div>
        </div>
      </section>

      {/* Scroll анимации (anime.js) */}
      <ScrollReveal />
    </div>
  );
}
